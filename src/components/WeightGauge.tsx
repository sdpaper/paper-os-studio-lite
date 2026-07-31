type Props = { value: number }
export function WeightGauge({ value }: Props) {
  const percent = Math.min(value / 50 * 100, 100)
  return <div className="gauge-wrap"><div className="gauge-caption"><span>0g</span><span>규격 한도 50g</span></div><div className="gauge"><div className="gauge-fill" style={{ width: `${percent}%` }} /></div><div className="gauge-caption"><span>가벼움</span><span>{value > 50 ? '초과' : '여유 있음'}</span></div></div>
}
