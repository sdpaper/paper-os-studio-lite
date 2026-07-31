import { ArrowUpRight, Lightbulb } from 'lucide-react'
import type { Recommendation } from '../engine/recommendation'

type Props = { recommendation: Recommendation }
export function RecommendationCard({ recommendation }: Props) {
 return <section className="recommendation"><div className="rec-icon"><Lightbulb size={19}/></div><div><span className="section-kicker">PAPER CONCIERGE · {recommendation.rating}/5</span><h2>{recommendation.headline}</h2><p>{recommendation.message}</p><button>구성 가이드 보기 <ArrowUpRight size={15}/></button></div></section>
}
