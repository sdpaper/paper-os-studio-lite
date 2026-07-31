import { Check, Stamp, TriangleAlert } from 'lucide-react'
import { WeightGauge } from './WeightGauge'
type Props = { total: number; thickness: number; postage: number; standard: boolean }
export function ResultCard({ total, thickness, postage, standard }: Props) {
  return <section className="result-card"><div className="result-top"><span className="section-kicker">ESTIMATED RESULT</span><span className={`status ${standard ? '' : 'status-warn'}`}>{standard ? <Check size={13} /> : <TriangleAlert size={13} />}{standard ? '규격우편 가능' : '규격 확인 필요'}</span></div><div className="total"><span>{total.toFixed(1)}</span><em>g</em></div><p className="subline">예상 총중량 · 봉투 포함</p><WeightGauge value={total} /><div className="result-grid"><div><span>예상 두께</span><strong>{thickness.toFixed(1)} <small>mm</small></strong></div><div><span>예상 우편요금</span><strong>{postage.toLocaleString()} <small>원</small></strong></div></div><div className="notice"><Stamp size={17} /><p>요금은 국내통상우편 기준의 안내값입니다.<br />정확한 요금은 우체국 접수 시 확인해 주세요.</p></div></section>
}
