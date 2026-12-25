// Hooks e utilitários base (autocontidos, copiáveis diretamente para src/motion/)
export {
  clamp01,
  lerp,
  inverseLerp,
  smoothstep,
  easeOutCubic,
  segmentProgress,
} from "./math";
export {
  MotionOverrideProvider,
  useMotionOverride,
  type MotionOverrideProviderProps,
} from "./motionContext";
export {
  usePrefersReducedMotion,
  useSystemPrefersReducedMotion,
} from "./usePrefersReducedMotion";
export {
  useInViewport,
  type UseInViewportOptions,
} from "./useInViewport";
export {
  useScrollProgress,
  type ScrollProgressMode,
  type UseScrollProgressOptions,
} from "./useScrollProgress";
export { supportsScrollDrivenCss } from "./supportsScrollDrivenCss";

// Protótipos de movimento ligados ao scroll
export {
  StickyChapterMorph,
  type StickyChapterItem,
  type StickyChapterMorphProps,
} from "./StickyChapterMorph";
export {
  ScrollDrivenCssBand,
  type BandPillarItem,
  type ScrollDrivenCssBandProps,
} from "./ScrollDrivenCssBand";
export {
  BlueprintPathDiagram,
  type BlueprintPathDiagramProps,
} from "./BlueprintPathDiagram";
export {
  ScrollReactiveCanvasField,
  type ScrollReactiveCanvasFieldProps,
} from "./ScrollReactiveCanvasField";
export {
  KineticTypeMask,
  type KineticTypeMaskProps,
} from "./KineticTypeMask";
export {
  HorizontalEditorialTrack,
  type EditorialSlideItem,
  type HorizontalEditorialTrackProps,
} from "./HorizontalEditorialTrack";
export {
  SplitDepthCurtain,
  type SplitPresetId,
  type SplitDepthCurtainProps,
} from "./SplitDepthCurtain";
