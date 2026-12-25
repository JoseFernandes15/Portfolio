import { render } from "@testing-library/react";
import { StrictMode, useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MotionOverrideProvider, usePrefersReducedMotion, useScrollProgress } from "../motion";

interface HarnessProps {
  onProgress: (p: number) => void;
  reducedOverride?: boolean | null;
  paused?: boolean;
}

function ScrollHarness({ onProgress, reducedOverride, paused = false }: HarnessProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion(reducedOverride);
  useScrollProgress(ref, {
    mode: "sticky",
    disabled: reduced,
    paused,
    fallbackProgress: 1,
    emitState: false,
    onProgress,
  });
  return <div ref={ref} data-reduced={reduced ? "true" : "false"} />;
}

describe("Hooks de motion: cleanup StrictMode, paused e prefers-reduced-motion", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("regista listeners passivos de scroll/resize e limpa rAF + listeners no desmonte sob StrictMode", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const removeSpy = vi.spyOn(window, "removeEventListener");
    const cancelRafSpy = vi.spyOn(window, "cancelAnimationFrame");
    vi.spyOn(window, "requestAnimationFrame").mockImplementation(() => 42);

    const onProgress = vi.fn();

    const { unmount } = render(
      <StrictMode>
        <ScrollHarness onProgress={onProgress} reducedOverride={false} />
      </StrictMode>,
    );

    const scrollAdds = addSpy.mock.calls.filter(([event]) => event === "scroll");
    const resizeAdds = addSpy.mock.calls.filter(([event]) => event === "resize");
    expect(scrollAdds.length).toBeGreaterThanOrEqual(1);
    expect(resizeAdds.length).toBeGreaterThanOrEqual(1);

    unmount();

    const scrollRemoves = removeSpy.mock.calls.filter(([event]) => event === "scroll");
    const resizeRemoves = removeSpy.mock.calls.filter(([event]) => event === "resize");
    expect(scrollRemoves.length).toBe(scrollAdds.length);
    expect(resizeRemoves.length).toBe(resizeAdds.length);
    expect(cancelRafSpy).toHaveBeenCalledWith(42);
  });

  it("em modo paused suspende listeners sem disparar onProgress(fallbackProgress)", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const onProgress = vi.fn();

    render(<ScrollHarness onProgress={onProgress} reducedOverride={false} paused={true} />);

    const scrollAdds = addSpy.mock.calls.filter(([event]) => event === "scroll");
    expect(scrollAdds).toHaveLength(0);
    expect(onProgress).not.toHaveBeenCalled();
  });

  it("em prefers-reduced-motion não regista listeners de scroll e devolve fallbackProgress = 1", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const onProgress = vi.fn();

    const { container } = render(
      <MotionOverrideProvider reducedMotion={true}>
        <ScrollHarness onProgress={onProgress} />
      </MotionOverrideProvider>,
    );

    const scrollAdds = addSpy.mock.calls.filter(([event]) => event === "scroll");
    expect(scrollAdds).toHaveLength(0);
    expect(onProgress).toHaveBeenCalledWith(1);
    expect(container.firstChild).toHaveAttribute("data-reduced", "true");
  });
});
