export type CinematicQuality = "low" | "balanced" | "cinematic";

export interface CinematicQualityProfile {
  readonly pixelRatio: number;
  readonly postprocessing: boolean;
  readonly effectPixelRatio: number;
  readonly bloom: boolean;
  readonly bloomStrength: number;
  readonly bloomRadius: number;
  readonly bloomThreshold: number;
  readonly vignetteStrength: number;
  readonly fogNear: number;
  readonly fogFar: number;
}

export const cinematicQualityProfiles: Readonly<Record<CinematicQuality, CinematicQualityProfile>> = {
  low: {
    pixelRatio: 1,
    postprocessing: false,
    effectPixelRatio: 0.65,
    bloom: false,
    bloomStrength: 0,
    bloomRadius: 0.35,
    bloomThreshold: 1.5,
    vignetteStrength: 0,
    fogNear: 35,
    fogFar: 96,
  },
  balanced: {
    pixelRatio: 1.2,
    postprocessing: true,
    effectPixelRatio: 0.8,
    bloom: true,
    bloomStrength: 0.28,
    bloomRadius: 0.38,
    bloomThreshold: 1.35,
    vignetteStrength: 0.2,
    fogNear: 38,
    fogFar: 108,
  },
  cinematic: {
    pixelRatio: 1.5,
    postprocessing: true,
    effectPixelRatio: 1,
    bloom: true,
    bloomStrength: 0.42,
    bloomRadius: 0.46,
    bloomThreshold: 1.3,
    vignetteStrength: 0.25,
    fogNear: 42,
    fogFar: 118,
  },
};
