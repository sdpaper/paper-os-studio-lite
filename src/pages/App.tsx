import { useState } from 'react'
import { Hero } from '../components/Hero'
import { StepForm } from '../components/StepForm'
import { ResultCard } from '../components/ResultCard'
import { RecommendationCard } from '../components/RecommendationCard'
import { calculatePaperOsEstimate, DEFAULT_INVITATION_CONFIGURATION } from '../engine'

export default function App() { const [input,setInput]=useState(DEFAULT_INVITATION_CONFIGURATION); const result=calculatePaperOsEstimate(input); return <main><Hero/><div className="content"><StepForm input={input} onChange={setInput}/><aside><ResultCard total={result.weight.total} thickness={result.thickness} postage={result.postage.amount} standard={result.postage.standard}/><RecommendationCard recommendation={result.recommendation}/></aside></div><footer><span>© 2026 salon de paper</span><span>Paper OS Studio Lite · v0.1</span></footer></main> }
