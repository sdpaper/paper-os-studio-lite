import { RECOMMENDED_POSTAGE_WEIGHT_LIMIT } from '../data/postage'
import { PAPER_WEIGHTS } from '../data/paper'
import type { InvitationConfiguration } from './index'
import type { PostageResult } from './postage'
import type { WeightBreakdown } from './weight'

export type RecommendationInput = { configuration: InvitationConfiguration; weight: WeightBreakdown; postage: PostageResult }
export type Recommendation = { rating: number; headline: string; message: string }

export function calculateRecommendation({ configuration, weight, postage }: RecommendationInput): Recommendation {
  if (!postage.standard) return { rating: 3, headline: '규격 확인이 필요합니다.', message: '규격 봉투로 변경하거나 구성물을 줄여 일반우편 발송 조건을 맞춰 보세요.' }
  if (weight.total > RECOMMENDED_POSTAGE_WEIGHT_LIMIT) {
    const lighterPaper = PAPER_WEIGHTS.filter((gsm) => gsm < configuration.paperGsm).at(-1)
    const message = lighterPaper
      ? `${configuration.paperGsm}g 대신 ${lighterPaper}g을 선택하면 우편요금을 절약할 수 있습니다.`
      : '가벼운 식권 또는 단면 약도로 무게를 조절해 보세요.'
    return { rating: 4, headline: '일반우편 발송이 가능합니다.', message }
  }
  return { rating: 5, headline: '★★★★★ 추천 구성입니다.', message: '현재 구성은 일반우편 발송이 가능하며, 균형 잡힌 무게를 유지합니다.' }
}
