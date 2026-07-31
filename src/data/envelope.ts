export type EnvelopeSize = { id: string; label: string; width: number; height: number }

export const ENVELOPE_WEIGHT_FACTOR = 2.12
export const ENVELOPE_LAYER_COUNT = 2
export const DEFAULT_ENVELOPE_GSM = 120
export const DEFAULT_ENVELOPE_SIZE_ID = 'standard'

export const ENVELOPE_SIZES: readonly EnvelopeSize[] = [
  { id: 'standard', label: '일반 봉투 · 220 × 105 mm', width: 220, height: 105 },
  { id: 'c5', label: 'C5 봉투 · 229 × 162 mm', width: 229, height: 162 },
  { id: 'square', label: '정사각 봉투 · 160 × 160 mm', width: 160, height: 160 },
]

export const STANDARD_MAIL_DIMENSIONS = {
  minimumWidth: 140,
  maximumWidth: 235,
  minimumHeight: 90,
  maximumHeight: 120,
  maximumThickness: 5,
} as const

export function getEnvelopeSize(id: string): EnvelopeSize {
  return ENVELOPE_SIZES.find((size) => size.id === id) ?? ENVELOPE_SIZES[0]
}
