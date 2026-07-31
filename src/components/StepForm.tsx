import { ENVELOPE_SIZES } from '../data/envelope'
import { PAPER_SHEET_OPTIONS, PAPER_WEIGHTS } from '../data/paper'
import type { ExtraId, InvitationConfiguration } from '../engine'

type Props = { input: InvitationConfiguration; onChange: (next: InvitationConfiguration) => void }
export function StepForm({ input, onChange }: Props) {
 const set = <K extends keyof InvitationConfiguration>(key: K, value: InvitationConfiguration[K]) => onChange({ ...input, [key]: value })
 const toggle = (key: ExtraId) => onChange({ ...input, extras: { ...input.extras, [key]: !input.extras[key] } })
 return <section className="form-card"><div className="form-head"><span className="section-kicker">01 — INVITATION SPECS</span><h2>나의 청첩장 구성</h2><p>입력값을 바꾸면 결과가 바로 업데이트됩니다.</p></div>
 <div className="form-section"><label>청첩장 사이즈 <small>mm</small></label><div className="dimension"><NumberInput value={input.width} onChange={v=>set('width',v)} /><b>×</b><NumberInput value={input.height} onChange={v=>set('height',v)} /></div></div>
 <div className="form-section split"><Field label="종이 평량" value={input.paperGsm} options={PAPER_WEIGHTS} suffix="gsm" onChange={v=>set('paperGsm',v)} /><Field label="장수" value={input.sheets} options={PAPER_SHEET_OPTIONS} suffix="장" onChange={v=>set('sheets',v)} /></div>
 <div className="form-section"><label>봉투 선택</label><select value={`${input.envelopeWidth}-${input.envelopeHeight}`} onChange={e=>{const [w,h]=e.target.value.split('-').map(Number); onChange({...input,envelopeWidth:w,envelopeHeight:h})}}>{ENVELOPE_SIZES.map(s=><option key={s.id} value={`${s.width}-${s.height}`}>{s.label}</option>)}</select><div className="inline-select"><span>봉투 평량</span><select value={input.envelopeGsm} onChange={e=>set('envelopeGsm',Number(e.target.value))}>{PAPER_WEIGHTS.map(x=><option key={x} value={x}>{x} gsm</option>)}</select></div></div>
 <div className="form-section extras"><label>함께 넣을 구성</label>{([['ticket','식권','90 × 50 mm'],['map','약도','100 × 148 mm'],['rsvp','RSVP 카드','90 × 50 mm'],['sticker','봉인 스티커','원형 25 mm']] as const).map(([key,title,detail])=><button className={`extra ${input.extras[key] ? 'active' : ''}`} onClick={()=>toggle(key)} key={key}><span><b>{title}</b><small>{detail}</small></span><i>{input.extras[key] ? '✓' : '+'}</i></button>)}</div>
 </section>
}
function NumberInput({value,onChange}:{value:number;onChange:(v:number)=>void}) { return <input type="number" min="1" value={value} onChange={e=>onChange(Number(e.target.value)||1)} /> }
function Field({label,value,options,suffix,onChange}:{label:string;value:number;options:readonly number[];suffix:string;onChange:(v:number)=>void}) { return <div><label>{label}</label><select value={value} onChange={e=>onChange(Number(e.target.value))}>{options.map(n=><option value={n} key={n}>{n} {suffix}</option>)}</select></div> }
