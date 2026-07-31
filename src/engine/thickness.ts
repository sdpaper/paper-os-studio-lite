import { ENVELOPE_LAYER_COUNT } from '../data/envelope'
import { EXTRA_PROFILES, ZERO_GRAMS, type ExtraId } from '../data/extras'
import { GRAMS_PER_KILOGRAM, getPaperProfile } from '../data/paper'

export type ThicknessConfiguration = {
  paperGsm: number
  sheets: number
  envelopeGsm: number
  extras: Record<ExtraId, boolean>
}

export function calculateThickness(configuration: ThicknessConfiguration): number {
  const invitation = configuration.sheets * (configuration.paperGsm / GRAMS_PER_KILOGRAM) * getPaperProfile(configuration.paperGsm).thicknessCoefficient
  const envelope = ENVELOPE_LAYER_COUNT * (configuration.envelopeGsm / GRAMS_PER_KILOGRAM) * getPaperProfile(configuration.envelopeGsm).thicknessCoefficient
  const extras = (Object.keys(EXTRA_PROFILES) as ExtraId[]).reduce((total, id) => configuration.extras[id] ? total + EXTRA_PROFILES[id].thickness : total, ZERO_GRAMS)
  return invitation + envelope + extras
}
