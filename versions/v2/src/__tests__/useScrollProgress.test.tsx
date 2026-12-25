import { act, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TIMELINE_CHAPTERS } from "../data/portfolio";
import { MotionOverrideProvider } from "../motion/motionContext";
import { StickyChapterMorph } from "../motion/StickyChapterMorph";
import { usePrefersReducedMotion } from "../motion/usePrefersReducedMotion";
import { useScrollProgress } from "../motion/useScrollProgress";

function ScrollHarness({
  onProgress,
  fallbackProgress = 0.5,
  paused = false,
}: {
  onProgress: (progress: number) => void;
  fallbackProgress?: number;
  paused?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useScrollProgress(ref, {
    mode: "sticky",
    disabled: reduced,
    paused,
    fallbackProgress,
    emitState: false,
    onProgress,
  });

  return (
    <div ref={ref} data-reduced={reduced ? "true" : "false"}>
      {reduced ? "reduced" : "active"}
    </div>
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("useScrollProgress cleanup, paused e prefers-reduced-motion", () => {
  it("não regista listeners de scroll e emite fallbackProgress imediato quando prefers-reduced-motion está ativo", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const onProgress = vi.fn();

    render(
      <MotionOverrideProvider reducedMotion={true}>
        <ScrollHarness onProgress={onProgress} fallbackProgress={0.5} />
      </MotionOverrideProvider>,
    );

    expect(screen.getByText("reduced")).toBeInTheDocument();
    expect(onProgress).toHaveBeenCalledWith(0.5);

    const scrollCalls = addSpy.mock.calls.filter(([event]) => event === "scroll");
    expect(scrollCalls).toHaveLength(0);
  });

  it("suspende listeners sem invocar onProgress(fallbackProgress) quando paused está ativo", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const onProgress = vi.fn();

    render(
      <MotionOverrideProvider reducedMotion={false}>
        <ScrollHarness onProgress={onProgress} fallbackProgress={0.5} paused={true} />
      </MotionOverrideProvider>,
    );

    expect(onProgress).not.toHaveBeenCalled();
    const scrollCalls = addSpy.mock.calls.filter(([event]) => event === "scroll");
    expect(scrollCalls).toHaveLength(0);
  });

  it("remove listeners scroll/resize e cancela requestAnimationFrame pendente no cleanup", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const removeSpy = vi.spyOn(window, "removeEventListener");
    const rafSpy = vi
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation(() => 42);
    const cancelSpy = vi
      .spyOn(window, "cancelAnimationFrame")
      .mockImplementation(() => {});

    const onProgress = vi.fn();

    const { unmount } = render(
      <MotionOverrideProvider reducedMotion={false}>
        <ScrollHarness onProgress={onProgress} />
      </MotionOverrideProvider>,
    );

    expect(rafSpy).toHaveBeenCalled();
    expect(addSpy.mock.calls.some(([event]) => event === "scroll")).toBe(true);
    expect(addSpy.mock.calls.some(([event]) => event === "resize")).toBe(true);

    unmount();

    expect(cancelSpy).toHaveBeenCalledWith(42);
    expect(removeSpy.mock.calls.some(([event]) => event === "scroll")).toBe(
      true,
    );
    expect(removeSpy.mock.calls.some(([event]) => event === "resize")).toBe(
      true,
    );
  });

  it("inicia StickyChapterMorph em modo compacto (< 960px) na etapa 2019–2020 (Etapa 1/4, nunca 28%)", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          matches: query.includes("max-width: 959px"),
          media: query,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as unknown as MediaQueryList,
    );

    render(
      <MotionOverrideProvider reducedMotion={false}>
        <StickyChapterMorph heading="Percurso" chapters={TIMELINE_CHAPTERS} />
      </MotionOverrideProvider>,
    );

    expect(screen.getByText("Etapa 1/4")).toBeInTheDocument();
    expect(screen.queryByText("28%")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "2019–2020" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("mantém o readout 'Estático' em StickyChapterMorph sob reducedMotion mesmo após transições de IntersectionObserver", () => {
    const callbacks: Array<(entries: Partial<IntersectionObserverEntry>[]) => void> = [];
    const OriginalIO = globalThis.IntersectionObserver;

    class TriggerableIO {
      constructor(cb: (entries: Partial<IntersectionObserverEntry>[]) => void) {
        callbacks.push(cb);
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }

    globalThis.IntersectionObserver =
      TriggerableIO as unknown as typeof IntersectionObserver;

    try {
      render(
        <MotionOverrideProvider reducedMotion={true}>
          <StickyChapterMorph heading="Percurso" chapters={TIMELINE_CHAPTERS} />
        </MotionOverrideProvider>,
      );

      expect(screen.getByText("Estático")).toBeInTheDocument();
      expect(screen.queryByText("50%")).not.toBeInTheDocument();

      // Simula saída e reentrada na viewport via IntersectionObserver
      act(() => {
        for (const cb of callbacks) {
          cb([{ isIntersecting: false }]);
          cb([{ isIntersecting: true }]);
        }
      });

      expect(screen.getByText("Estático")).toBeInTheDocument();
      expect(screen.queryByText("50%")).not.toBeInTheDocument();
    } finally {
      globalThis.IntersectionObserver = OriginalIO;
    }
  });
});
