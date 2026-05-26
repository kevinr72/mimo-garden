"use client"

import { useState } from "react"
import toast, { Toaster } from "react-hot-toast"
import {
  Leaf, Search, Droplets, Bug, Map, Users, Calendar, FlaskConical,
  Loader2, ArrowLeft, Sparkles, Sun, Thermometer, Shield, ChevronRight
} from "lucide-react"

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

type View = "home" | "identify" | "care" | "pest" | "planner" | "companion" | "seasonal" | "soil"

interface Feature {
  id: View
  title: string
  desc: string
  icon: React.ElementType
  color: string
  gradient: string
}

const features: Feature[] = [
  { id: "identify", title: "Plant Identification", desc: "Describe a plant and get instant identification", icon: Search, color: "text-emerald-400", gradient: "from-emerald-500/20 to-emerald-600/5" },
  { id: "care", title: "Care Schedule", desc: "Get personalized care plans for any plant", icon: Droplets, color: "text-sky-400", gradient: "from-sky-500/20 to-sky-600/5" },
  { id: "pest", title: "Pest Diagnosis", desc: "Diagnose plant diseases and pests", icon: Bug, color: "text-red-400", gradient: "from-red-500/20 to-red-600/5" },
  { id: "planner", title: "Garden Planner", desc: "Design your perfect garden layout", icon: Map, color: "text-violet-400", gradient: "from-violet-500/20 to-violet-600/5" },
  { id: "companion", title: "Companion Planting", desc: "Find the best plant companions", icon: Users, color: "text-amber-400", gradient: "from-amber-500/20 to-amber-600/5" },
  { id: "seasonal", title: "Seasonal Guide", desc: "What to plant and harvest this season", icon: Calendar, color: "text-orange-400", gradient: "from-orange-500/20 to-orange-600/5" },
  { id: "soil", title: "Soil Analysis", desc: "Analyze and improve your soil", icon: FlaskConical, color: "text-teal-400", gradient: "from-teal-500/20 to-teal-600/5" },
]

export default function Home() {
  const [view, setView] = useState<View>("home")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  return (
    <main className="min-h-screen relative overflow-hidden">
      <Toaster position="top-right" toastOptions={{ style: { background: '#1a1a2e', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />

      {/* Floating decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-600/10 rounded-full blur-3xl animate-float-delayed" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-lime-500/5 rounded-full blur-3xl animate-pulse-slow" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <Leaf className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent">
              MiMo Garden
            </h1>
          </div>
          <p className="text-gray-400 text-lg">AI-Powered Smart Gardening Assistant</p>
          <div className="flex items-center justify-center gap-2 mt-2 text-sm text-gray-500">
            <Sparkles className="w-4 h-4" />
            <span>Powered by MiMo V2.5</span>
          </div>
        </header>

        {view === "home" ? (
          <HomeView features={features} onSelect={setView} />
        ) : (
          <FeatureView
            view={view}
            features={features}
            loading={loading}
            result={result}
            setLoading={setLoading}
            setResult={setResult}
            onBack={() => { setView("home"); setResult(null) }}
          />
        )}
      </div>
    </main>
  )
}

function HomeView({ features, onSelect }: { features: Feature[]; onSelect: (v: View) => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {features.map((f) => (
        <button
          key={f.id}
          onClick={() => onSelect(f.id)}
          className={`glass rounded-2xl p-6 text-left group hover:scale-[1.02] transition-all duration-300 bg-gradient-to-br ${f.gradient}`}
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center ${f.color}`}>
              <f.icon className="w-6 h-6" />
            </div>
            <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-gray-400 group-hover:translate-x-1 transition-all" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">{f.title}</h3>
          <p className="text-sm text-gray-400">{f.desc}</p>
        </button>
      ))}
    </div>
  )
}

function FeatureView({ view, features, loading, result, setLoading, setResult, onBack }: {
  view: View; features: Feature[]; loading: boolean; result: any
  setLoading: (b: boolean) => void; setResult: (r: any) => void; onBack: () => void
}) {
  const feature = features.find(f => f.id === view)!

  const handleSubmit = async (data: Record<string, string>) => {
    setLoading(true)
    setResult(null)
    try {
      const endpoints: Record<View, { url: string; method: string }> = {
        identify: { url: "/api/identify/", method: "POST" },
        care: { url: "/api/care/schedule", method: "POST" },
        pest: { url: "/api/pest/diagnose", method: "POST" },
        planner: { url: "/api/planner/layout", method: "POST" },
        companion: { url: "/api/companion/find", method: "POST" },
        seasonal: { url: "/api/seasonal/guide", method: "POST" },
        soil: { url: "/api/soil/analyze", method: "POST" },
      }
      const ep = endpoints[view]
      const res = await fetch(`${API}${ep.url}`, {
        method: ep.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(`API error: ${res.status}`)
      const json = await res.json()
      setResult(json)
      toast.success("Analysis complete!")
    } catch (err: any) {
      toast.error(err.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to features
      </button>

      <div className="glass rounded-2xl p-8 mb-6">
        <div className="flex items-center gap-3 mb-6">
          <div className={`w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center ${feature.color}`}>
            <feature.icon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{feature.title}</h2>
            <p className="text-sm text-gray-400">{feature.desc}</p>
          </div>
        </div>

        {view === "identify" && <IdentifyForm onSubmit={handleSubmit} loading={loading} />}
        {view === "care" && <CareForm onSubmit={handleSubmit} loading={loading} />}
        {view === "pest" && <PestForm onSubmit={handleSubmit} loading={loading} />}
        {view === "planner" && <PlannerForm onSubmit={handleSubmit} loading={loading} />}
        {view === "companion" && <CompanionForm onSubmit={handleSubmit} loading={loading} />}
        {view === "seasonal" && <SeasonalForm onSubmit={handleSubmit} loading={loading} />}
        {view === "soil" && <SoilForm onSubmit={handleSubmit} loading={loading} />}
      </div>

      {loading && (
        <div className="glass rounded-2xl p-12 flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
          <p className="text-gray-400">MiMo is analyzing...</p>
        </div>
      )}

      {result && !loading && <ResultCard data={result} />}
    </div>
  )
}

function ResultCard({ data }: { data: any }) {
  const renderValue = (val: any, key = ""): React.ReactNode => {
    if (val === null || val === undefined) return <span className="text-gray-500">N/A</span>
    if (typeof val === "boolean") return val ? <span className="text-emerald-400">Yes ✓</span> : <span className="text-red-400">No ✗</span>
    if (typeof val === "string" || typeof val === "number") return <span className="text-gray-200">{String(val)}</span>
    if (Array.isArray(val)) return (
      <ul className="space-y-1.5 ml-1">
        {val.map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span><span className="text-gray-300">{typeof item === "string" ? item : JSON.stringify(item)}</span></li>)}
      </ul>
    )
    if (typeof val === "object") return (
      <div className="space-y-3 ml-1 border-l border-white/5 pl-4">
        {Object.entries(val).map(([k, v]) => (
          <div key={k}>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{k.replace(/_/g, " ")}</span>
            <div className="mt-1">{renderValue(v, k)}</div>
          </div>
        ))}
      </div>
    )
    return <span className="text-gray-300">{String(val)}</span>
  }

  return (
    <div className="glass rounded-2xl p-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-emerald-400" />
        <h3 className="text-lg font-semibold text-white">Analysis Result</h3>
      </div>
      <div className="space-y-4">
        {Object.entries(data).map(([key, value]) => (
          <div key={key} className="bg-white/[0.02] rounded-xl p-4">
            <h4 className="text-sm font-semibold text-emerald-400/80 uppercase tracking-wider mb-2">{key.replace(/_/g, " ")}</h4>
            {renderValue(value, key)}
          </div>
        ))}
      </div>
    </div>
  )
}

// === FORMS ===

function IdentifyForm({ onSubmit, loading }: { onSubmit: (d: Record<string, string>) => void; loading: boolean }) {
  const [desc, setDesc] = useState("")
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit({ description: desc }) }} className="space-y-4">
      <textarea className="input-garden h-32 resize-none" placeholder="Describe the plant... (e.g., 'A small plant with oval green leaves, white flowers, grows in shady areas')" value={desc} onChange={e => setDesc(e.target.value)} />
      <button type="submit" disabled={loading || !desc.trim()} className="btn-garden disabled:opacity-50 flex items-center gap-2">
        <Search className="w-4 h-4" /> Identify Plant
      </button>
    </form>
  )
}

function CareForm({ onSubmit, loading }: { onSubmit: (d: Record<string, string>) => void; loading: boolean }) {
  const [plant, setPlant] = useState("")
  const [env, setEnv] = useState("indoor")
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit({ plant_name: plant, environment: env }) }} className="space-y-4">
      <input className="input-garden" placeholder="Plant name (e.g., Monstera, Snake Plant)" value={plant} onChange={e => setPlant(e.target.value)} />
      <div className="flex gap-3">
        {["indoor", "outdoor", "balcony"].map(opt => (
          <button key={opt} type="button" onClick={() => setEnv(opt)} className={`px-4 py-2 rounded-xl text-sm transition-all ${env === opt ? "bg-sky-500/20 text-sky-300 border border-sky-500/30" : "bg-white/5 text-gray-400 border border-white/10 hover:border-white/20"}`}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</button>
        ))}
      </div>
      <button type="submit" disabled={loading || !plant.trim()} className="btn-garden disabled:opacity-50 flex items-center gap-2">
        <Droplets className="w-4 h-4" /> Get Care Plan
      </button>
    </form>
  )
}

function PestForm({ onSubmit, loading }: { onSubmit: (d: Record<string, string>) => void; loading: boolean }) {
  const [plant, setPlant] = useState("")
  const [symptoms, setSymptoms] = useState("")
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit({ plant_name: plant, symptoms }) }} className="space-y-4">
      <input className="input-garden" placeholder="Plant name" value={plant} onChange={e => setPlant(e.target.value)} />
      <textarea className="input-garden h-28 resize-none" placeholder="Describe the symptoms... (e.g., 'Yellow spots on leaves, wilting, tiny insects on stems')" value={symptoms} onChange={e => setSymptoms(e.target.value)} />
      <button type="submit" disabled={loading || !plant.trim() || !symptoms.trim()} className="btn-garden disabled:opacity-50 flex items-center gap-2">
        <Bug className="w-4 h-4" /> Diagnose Problem
      </button>
    </form>
  )
}

function PlannerForm({ onSubmit, loading }: { onSubmit: (d: Record<string, string>) => void; loading: boolean }) {
  const [space, setSpace] = useState("")
  const [climate, setClimate] = useState("")
  const [exp, setExp] = useState("beginner")
  const [prefs, setPrefs] = useState("")
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit({ space, climate, experience: exp, preferences: prefs }) }} className="space-y-4">
      <input className="input-garden" placeholder="Available space (e.g., '10x10ft backyard', 'small balcony')" value={space} onChange={e => setSpace(e.target.value)} />
      <input className="input-garden" placeholder="Climate (e.g., 'tropical', 'temperate', 'arid')" value={climate} onChange={e => setClimate(e.target.value)} />
      <div className="flex gap-3">
        {["beginner", "intermediate", "advanced"].map(opt => (
          <button key={opt} type="button" onClick={() => setExp(opt)} className={`px-4 py-2 rounded-xl text-sm transition-all ${exp === opt ? "bg-violet-500/20 text-violet-300 border border-violet-500/30" : "bg-white/5 text-gray-400 border border-white/10 hover:border-white/20"}`}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</button>
        ))}
      </div>
      <textarea className="input-garden h-20 resize-none" placeholder="Preferences (optional: herbs, flowers, vegetables...)" value={prefs} onChange={e => setPrefs(e.target.value)} />
      <button type="submit" disabled={loading || !space.trim() || !climate.trim()} className="btn-garden disabled:opacity-50 flex items-center gap-2">
        <Map className="w-4 h-4" /> Plan My Garden
      </button>
    </form>
  )
}

function CompanionForm({ onSubmit, loading }: { onSubmit: (d: Record<string, string>) => void; loading: boolean }) {
  const [plant, setPlant] = useState("")
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit({ plant_name: plant }) }} className="space-y-4">
      <input className="input-garden" placeholder="Plant name (e.g., Tomato, Basil, Rose)" value={plant} onChange={e => setPlant(e.target.value)} />
      <button type="submit" disabled={loading || !plant.trim()} className="btn-garden disabled:opacity-50 flex items-center gap-2">
        <Users className="w-4 h-4" /> Find Companions
      </button>
    </form>
  )
}

function SeasonalForm({ onSubmit, loading }: { onSubmit: (d: Record<string, string>) => void; loading: boolean }) {
  const [month, setMonth] = useState("")
  const [zone, setZone] = useState("")
  const [type, setType] = useState("vegetable")
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit({ month, climate_zone: zone, garden_type: type }) }} className="space-y-4">
      <input className="input-garden" placeholder="Month or season (e.g., 'June', 'Spring')" value={month} onChange={e => setMonth(e.target.value)} />
      <input className="input-garden" placeholder="Climate zone (e.g., 'USDA 9', 'tropical', 'Mediterranean')" value={zone} onChange={e => setZone(e.target.value)} />
      <div className="flex gap-3">
        {["vegetable", "flower", "herb", "fruit"].map(opt => (
          <button key={opt} type="button" onClick={() => setType(opt)} className={`px-4 py-2 rounded-xl text-sm transition-all ${type === opt ? "bg-orange-500/20 text-orange-300 border border-orange-500/30" : "bg-white/5 text-gray-400 border border-white/10 hover:border-white/20"}`}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</button>
        ))}
      </div>
      <button type="submit" disabled={loading || !month.trim() || !zone.trim()} className="btn-garden disabled:opacity-50 flex items-center gap-2">
        <Calendar className="w-4 h-4" /> Get Seasonal Guide
      </button>
    </form>
  )
}

function SoilForm({ onSubmit, loading }: { onSubmit: (d: Record<string, string>) => void; loading: boolean }) {
  const [desc, setDesc] = useState("")
  const [targets, setTargets] = useState("")
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit({ soil_description: desc, target_plants: targets }) }} className="space-y-4">
      <textarea className="input-garden h-28 resize-none" placeholder="Describe your soil... (e.g., 'Dark brown, clay-like, holds water, cracks when dry')" value={desc} onChange={e => setDesc(e.target.value)} />
      <input className="input-garden" placeholder="Target plants (optional: tomatoes, roses, succulents)" value={targets} onChange={e => setTargets(e.target.value)} />
      <button type="submit" disabled={loading || !desc.trim()} className="btn-garden disabled:opacity-50 flex items-center gap-2">
        <FlaskConical className="w-4 h-4" /> Analyze Soil
      </button>
    </form>
  )
}
