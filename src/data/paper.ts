export type PaperProfile = {
  gsm: number
  thicknessCoefficient: number
  density: number
  recommendationScore: number
}

export const SQUARE_MILLIMETRES_PER_SQUARE_METRE = 1_000_000
export const GRAMS_PER_KILOGRAM = 1_000
export const DEFAULT_SHEET_COUNT = 2
export const PAPER_SHEET_OPTIONS = [1, 2, 3, 4] as const

export const PAPER_PROFILES: Record<number, PaperProfile> = {
  120: { gsm: 120, thicknessCoefficient: 0.92, density: 1.3, recommendationScore: 5 },
  150: { gsm: 150, thicknessCoefficient: 0.92, density: 1.3, recommendationScore: 5 },
  180: { gsm: 180, thicknessCoefficient: 0.92, density: 1.3, recommendationScore: 4 },
  210: { gsm: 210, thicknessCoefficient: 0.92, density: 1.3, recommendationScore: 4 },
  240: { gsm: 240, thicknessCoefficient: 0.92, density: 1.3, recommendationScore: 4 },
  250: { gsm: 250, thicknessCoefficient: 0.92, density: 1.3, recommendationScore: 4 },
  300: { gsm: 300, thicknessCoefficient: 0.92, density: 1.3, recommendationScore: 3 },
  350: { gsm: 350, thicknessCoefficient: 0.92, density: 1.3, recommendationScore: 3 },
}

export const PAPER_WEIGHTS = Object.keys(PAPER_PROFILES).map(Number)
export const DEFAULT_PAPER_GSM = 240

export function getPaperProfile(gsm: number): PaperProfile {
  return PAPER_PROFILES[gsm] ?? {
    gsm,
    thicknessCoefficient: PAPER_PROFILES[DEFAULT_PAPER_GSM].thicknessCoefficient,
    density: PAPER_PROFILES[DEFAULT_PAPER_GSM].density,
    recommendationScore: PAPER_PROFILES[DEFAULT_PAPER_GSM].recommendationScore,
  }
}
