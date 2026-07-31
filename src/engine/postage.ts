import { STANDARD_MAIL_DIMENSIONS } from '../data/envelope'
import { POSTAGE_TABLE, type PostageBand } from '../data/postage'

export type PostageInput = { weight: number; thickness: number; envelopeWidth: number; envelopeHeight: number }
export type PostageResult = { amount: number; standard: boolean; band: PostageBand }

export function calculatePostage(input: PostageInput): PostageResult {
  const standard = input.envelopeWidth >= STANDARD_MAIL_DIMENSIONS.minimumWidth
    && input.envelopeWidth <= STANDARD_MAIL_DIMENSIONS.maximumWidth
    && input.envelopeHeight >= STANDARD_MAIL_DIMENSIONS.minimumHeight
    && input.envelopeHeight <= STANDARD_MAIL_DIMENSIONS.maximumHeight
    && input.thickness <= STANDARD_MAIL_DIMENSIONS.maximumThickness
  const band = POSTAGE_TABLE.find(({ maximumWeight }) => input.weight <= maximumWeight) ?? POSTAGE_TABLE[POSTAGE_TABLE.length - 1]
  return { amount: band.fee, standard, band }
}
