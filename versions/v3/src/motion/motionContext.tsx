import { createContext, useContext, type ReactNode } from "react";

/**
 * Contexto opcional para simular `prefers-reduced-motion` em sandboxes ou testes.
 * Quando nenhum Provider envolve a árvore, devolve `null` e os hooks respeitam
 * diretamente o sistema operativo do utilizador.
 */
const MotionOverrideContext = createContext<boolean | null>(null);

export interface MotionOverrideProviderProps {
  reducedMotion: boolean | null;
  children: ReactNode;
}

export function MotionOverrideProvider({
  reducedMotion,
  children,
}: MotionOverrideProviderProps) {
  return (
    <MotionOverrideContext.Provider value={reducedMotion}>
      {children}
    </MotionOverrideContext.Provider>
  );
}

export function useMotionOverride(): boolean | null {
  return useContext(MotionOverrideContext);
}
