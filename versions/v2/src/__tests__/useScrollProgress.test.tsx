import { render, screen } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MotionOverrideProvider } from "../motion/motionContext";
import { usePrefersReducedMotion } from "../motion/usePrefersReducedMotion";
import { useScrollProgress } from "../motion/useScrollProgress";

function ScrollHarness({
  onProgress,
  fallbackProgress = 0.5,
}: {
  onProgress: (progress: number) => void;
  fallbackProgress?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useScrollProgress(ref, {
    mode: "sticky",
    disabled: reduced,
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

describe("useScrollProgress cleanup e prefers-reduced-motion", () => {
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
    expect(
      addSpy.mock.calls.some(([event]) => event === "scroll"),
    ).toBe(true);
    expect(
      addSpy.mock.calls.some(([event]) => event === "resize"),
    ).toBe(true);

    unmount();

    expect(cancelSpy).toHaveBeenCalledWith(42);
    expect(
      removeSpy.mock.calls.some(([event]) => event === "scroll"),
    ).toBe(true);
    expect(
      removeSpy.mock.calls.some(([event]) => event === "resize"),
    ).toBe(true);
  });
});
