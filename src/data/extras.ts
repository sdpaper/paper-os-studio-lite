export type ExtraId = 'ticket' | 'map' | 'rsvp' | 'sticker'
export type ExtraProfile = {
  id: ExtraId
  label: string
  detail: string
  width: number
  height: number
  gsm: number
  count: number
  fixedWeight: number
  thickness: number
}

export const ZERO_GRAMS = 0
export const EXTRA_PROFILES: Record<ExtraId, ExtraProfile> = {
  ticket: { id: 'ticket', label: '식권', detail: '90 × 50 mm', width: 90, height: 50, gsm: 180, count: 1, fixedWeight: ZERO_GRAMS, thickness: 0.17 },
  map: { id: 'map', label: '약도', detail: '100 × 148 mm', width: 100, height: 148, gsm: 120, count: 1, fixedWeight: ZERO_GRAMS, thickness: 0.11 },
  rsvp: { id: 'rsvp', label: 'RSVP 카드', detail: '90 × 50 mm', width: 90, height: 50, gsm: 150, count: 1, fixedWeight: ZERO_GRAMS, thickness: 0.14 },
  sticker: { id: 'sticker', label: '봉인 스티커', detail: '원형 25 mm', width: ZERO_GRAMS, height: ZERO_GRAMS, gsm: ZERO_GRAMS, count: 1, fixedWeight: 0.15, thickness: 0.08 },
}
