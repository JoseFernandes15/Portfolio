import { useRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  HorizontalEditorialTrack,
  SplitDepthCurtain,
  usePrefersReducedMotion,
  useScrollProgress,
} from "../motion";

function ScrollProgressProbe({
  disabled,
  paused,
  onProgress,
}: {
  disabled?: boolean;
  paused?: boolean;
  onProgress: (p: number) => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  useScrollProgress(ref, {
    mode: "viewport",
    disabled,
    paused,
    fallbackProgress: 0.75,
    emitState: false,
    onProgress,
  });
  return <div ref={ref} data-testid="probe" />;
}

function ReducedProbe({ override }: { override?: boolean | null }) {
  const reduced = usePrefersReducedMotion(override);
  return <span data-testid="reduced">{reduced ? "yes" : "no"}</span>;
}

describe("Hooks de movimento e protótipos #6 e #7", () => {
  it("useScrollProgress distingue disabled (aplica fallbackProgress) de paused (não sobrescreve)", () => {
    const onProgressDisabled = vi.fn();
    render(
      <ScrollProgressProbe
        disabled={true}
        paused={false}
        onProgress={onProgressDisabled}
      />,
    );
    expect(onProgressDisabled).toHaveBeenCalledWith(0.75);

    const onProgressPaused = vi.fn();
    render(
      <ScrollProgressProbe
        disabled={false}
        paused={true}
        onProgress={onProgressPaused}
      />,
    );
    expect(onProgressPaused).not.toHaveBeenCalled();
  });

  it("usePrefersReducedMotion respeita override explícito", () => {
    const { rerender } = render(<ReducedProbe override={true} />);
    expect(screen.getByTestId("reduced")).toHaveTextContent("yes");

    rerender(<ReducedProbe override={false} />);
    expect(screen.getByTestId("reduced")).toHaveTextContent("no");
  });

  it("HorizontalEditorialTrack renderiza as 5 pranchas cronológicas e entra em modo Estático em reducedMotion", () => {
    render(<HorizontalEditorialTrack reducedMotion={true} />);

    expect(screen.getByText("Estático")).toBeInTheDocument();
    expect(screen.getByText("Ensino Secundário Profissional")).toBeInTheDocument();
    expect(screen.getByText("PAP na Casual Design e Estágio")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
  });

  it("HorizontalEditorialTrack ativa modo compacto (< 900px) e permite selecionar anos nos botões táteis", async () => {
    const user = userEvent.setup();
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(max-width: 899px)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      const { container } = render(
        <HorizontalEditorialTrack reducedMotion={false} />,
      );
      expect(container.querySelector(".het-root")).toHaveAttribute(
        "data-compact",
        "true",
      );

      const btn2022 = screen.getByRole("button", { name: "2022" });
      await user.click(btn2022);
      expect(btn2022).toHaveAttribute("aria-pressed", "true");
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it("SplitDepthCurtain marca a camada negativa com aria-hidden=true e alterna presets acessíveis", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <SplitDepthCurtain mode="interactive" initialPreset="fullstack" />,
    );

    const negLayer = container.querySelector(".sdc-layer--neg");
    expect(negLayer).toHaveAttribute("aria-hidden", "true");

    const dbBtn = screen.getByRole("button", { name: "Base de Dados" });
    await user.click(dbBtn);
    expect(dbBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("status")).toHaveTextContent(/Corte a 25%/);
  });

  it("SplitDepthCurtain fixa em Corte estático 50% quando reducedMotion é verdadeiro", () => {
    render(<SplitDepthCurtain mode="scroll" reducedMotion={true} />);
    expect(screen.getByText("Corte estático 50%")).toBeInTheDocument();
  });
});
