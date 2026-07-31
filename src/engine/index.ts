import { getEnvelopeSize, DEFAULT_ENVELOPE_GSM, DEFAULT_ENVELOPE_SIZE_ID } from '../data/envelope'
import { type ExtraId } from '../data/extras'
import { DEFAULT_PAPER_GSM, DEFAULT_SHEET_COUNT } from '../data/paper'
import { calculatePostage, type PostageResult } from './postage'
import { calculateRecommendation, type Recommendation } from './recommendation'
import { calculateThickness } from './thickness'
import { calculateWeight, type WeightBreakdown } from './weight'

export type InvitationConfiguration = {
  width: number
  height: number
  paperGsm: number
  sheets: number
  envelopeGsm: number
  envelopeWidth: number
  envelopeHeight: number
  extras: Record<ExtraId, boolean>
}
export type PaperOsEstimate = { weight: WeightBreakdown; thickness: number; postage: PostageResult; recommendation: Recommendation }

const defaultEnvelope = getEnvelopeSize(DEFAULT_ENVELOPE_SIZE_ID)
export const DEFAULT_INVITATION_CONFIGURATION: InvitationConfiguration = {
  width: 150,
  height: 100,
  paperGsm: DEFAULT_PAPER_GSM,
  sheets: DEFAULT_SHEET_COUNT,
  envelopeGsm: DEFAULT_ENVELOPE_GSM,
  envelopeWidth: defaultEnvelope.width,
  envelopeHeight: defaultEnvelope.height,
  extras: { ticket: true, map: true, rsvp: false, sticker: true },
}

export function calculatePaperOsEstimate(configuration: InvitationConfiguration): PaperOsEstimate {
  const weight = calculateWeight({ ...configuration, gsm: configuration.paperGsm, count: configuration.sheets })
  const thickness = calculateThickness({ paperGsm: configuration.paperGsm, sheets: configuration.sheets, envelopeGsm: configuration.envelopeGsm, extras: configuration.extras })
  const postage = calculatePostage({ weight: weight.total, thickness, envelopeWidth: configuration.envelopeWidth, envelopeHeight: configuration.envelopeHeight })
  const recommendation = calculateRecommendation({ configuration, weight, postage })
  return { weight, thickness, postage, recommendation }
}

export { calculateWeight } from './weight'
export { calculateThickness } from './thickness'
export { calculatePostage } from './postage'
export { calculateRecommendation } from './recommendation'
export type { ExtraId } from '../data/extras'
