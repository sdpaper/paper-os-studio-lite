import { ENVELOPE_WEIGHT_FACTOR } from '../data/envelope'
import { EXTRA_PROFILES, ZERO_GRAMS, type ExtraId } from '../data/extras'
import { SQUARE_MILLIMETRES_PER_SQUARE_METRE } from '../data/paper'

export type PaperWeightInput = { width: number; height: number; gsm: number; count: number }
export type WeightBreakdown = { invitation: number; envelope: number; extras: number; total: number }
export type WeightConfiguration = PaperWeightInput & {
  envelopeWidth: number
  envelopeHeight: number
  envelopeGsm: number
  extras: Record<ExtraId, boolean>
}

export function calculatePaperWeight({ width, height, gsm, count }: PaperWeightInput): number {
  return (width * height * gsm * count) / SQUARE_MILLIMETRES_PER_SQUARE_METRE
}

export function calculateWeight(configuration: WeightConfiguration): WeightBreakdown {
  const invitation = calculatePaperWeight(configuration)
  const envelope = calculatePaperWeight({ width: configuration.envelopeWidth, height: configuration.envelopeHeight, gsm: configuration.envelopeGsm, count: ENVELOPE_WEIGHT_FACTOR })
  const extras = (Object.keys(EXTRA_PROFILES) as ExtraId[]).reduce((total, id) => {
    if (!configuration.extras[id]) return total
    const extra = EXTRA_PROFILES[id]
    return total + extra.fixedWeight + calculatePaperWeight(extra)
  }, ZERO_GRAMS)

  return { invitation, envelope, extras, total: invitation + envelope + extras }
}
