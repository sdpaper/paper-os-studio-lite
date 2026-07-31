export type PostageBand = { maximumWeight: number; fee: number; label: string; recommended: boolean }

export const POSTAGE_TABLE: readonly PostageBand[] = [
  { maximumWeight: 5, fee: 430, label: '5g 이하', recommended: true },
  { maximumWeight: 25, fee: 520, label: '25g 이하', recommended: true },
  { maximumWeight: 50, fee: 630, label: '50g 이하', recommended: true },
  { maximumWeight: 100, fee: 740, label: '100g 이하', recommended: false },
  { maximumWeight: Number.POSITIVE_INFINITY, fee: 860, label: '100g 초과', recommended: false },
]

export const RECOMMENDED_POSTAGE_WEIGHT_LIMIT = 25
