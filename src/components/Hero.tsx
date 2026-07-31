import { ArrowDownRight, Sparkles } from 'lucide-react'

export function Hero() {
  return <header className="hero">
    <div className="brand"><span className="brand-mark">s</span><span>salon de paper</span></div>
    <div className="hero-copy"><div className="eyebrow"><Sparkles size={14} /> PAPER OS · STUDIO LITE</div><h1>당신의 초대가<br /><i>가볍게</i> 닿도록.</h1><p>청첩장의 종이 구성부터 우편요금까지,<br />보내기 전 한 번에 계산해보세요.</p></div>
    <div className="hero-foot"><span>SCROLL TO CALCULATE</span><ArrowDownRight size={19} /></div>
  </header>
}
