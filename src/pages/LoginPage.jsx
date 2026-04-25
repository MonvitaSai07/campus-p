import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Eye, EyeOff, GraduationCap, Users, BookOpen, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react'

const DEMO = [
  { role:'student', label:'Student',  icon:GraduationCap, user:'alex.johnson',   pass:'student123', color:'bg-brand-600' },
  { role:'parent',  label:'Parent',   icon:Users,         user:'robert.johnson', pass:'parent123',  color:'bg-emerald-600' },
  { role:'teacher', label:'Teacher',  icon:BookOpen,      user:'sarah.williams', pass:'teacher123', color:'bg-violet-600' },
  { role:'admin',   label:'Admin',    icon:ShieldCheck,   user:'admin',          pass:'admin123',   color:'bg-rose-600' },
]

const FEATURES = [
  { emoji:'📊', text:'Live attendance tracking' },
  { emoji:'🤖', text:'AI-powered insights' },
  { emoji:'💰', text:'Fee management' },
  { emoji:'📅', text:'Smart timetable' },
  { emoji:'📝', text:'Exam & grade tracker' },
  { emoji:'💬', text:'Parent-teacher messaging' },
]

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const { login } = useAuth()
  const navigate  = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      const { user } = await login(username, password)
      navigate(`/${user.role}`)
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const fill = (u, p) => { setUsername(u); setPassword(p); setError('') }

  return (
    <div className="min-h-screen flex bg-surface-2 dark:bg-[#0B0F1A]">

      {/* ── LEFT HERO ── */}
      <div className="hidden lg:flex lg:w-[52%] relative overflow-hidden flex-col justify-between p-12"
        style={{ background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #6366F1 100%)' }}>

        {/* Decorative blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/3 rounded-full blur-3xl" />
          {/* Grid pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
            <GraduationCap size={22} className="text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-[17px] leading-tight">Campus Pocket</p>
            <p className="text-white/60 text-[11px]">Smart School Management</p>
          </div>
        </div>

        {/* Hero text */}
        <div className="relative space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full mb-5">
              <Sparkles size={12} className="text-yellow-300" />
              <span className="text-white/90 text-[12px] font-medium">AI-powered school portal</span>
            </div>
            <h1 className="text-[46px] font-bold text-white leading-[1.1] tracking-tight">
              Your school,<br />
              <span className="text-white/70">in your pocket.</span>
            </h1>
            <p className="text-white/60 text-[15px] mt-4 leading-relaxed max-w-sm">
              Everything you need to manage students, track progress, and stay connected — all in one place.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-2 gap-2.5">
            {FEATURES.map(f => (
              <div key={f.text} className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5">
                <span className="text-[16px]">{f.emoji}</span>
                <span className="text-white/80 text-[12px] font-medium">{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom stats */}
        <div className="relative grid grid-cols-3 gap-3">
          {[['2K+','Students'],['50+','Teachers'],['99%','Uptime']].map(([v,l]) => (
            <div key={l} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
              <p className="text-white text-[24px] font-bold">{v}</p>
              <p className="text-white/50 text-[11px] mt-0.5">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT FORM ── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-[400px] fade-in">

          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center">
              <GraduationCap size={18} className="text-white" />
            </div>
            <span className="text-[16px] font-bold text-ink dark:text-[#E2E8F0]">Campus Pocket</span>
          </div>

          <h2 className="text-[28px] font-bold text-ink dark:text-[#E2E8F0] leading-tight">Welcome back 👋</h2>
          <p className="text-[14px] text-ink-3 dark:text-[#64748B] mt-1.5 mb-8">Sign in to your portal to continue</p>

          {/* Error */}
          {error && (
            <div className="mb-5 flex items-center gap-2.5 px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 rounded-xl">
              <div className="w-1.5 h-1.5 bg-danger rounded-full flex-shrink-0" />
              <p className="text-[13px] text-danger font-medium">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[12px] font-semibold text-ink-2 dark:text-[#CBD5E1] mb-1.5">Username</label>
              <input type="text" value={username} onChange={e => setUsername(e.target.value)}
                className="input h-11" placeholder="Enter your username" required />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-ink-2 dark:text-[#CBD5E1] mb-1.5">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input h-11 pr-11" placeholder="Enter your password" required />
                <button type="button" onClick={() => setShowPass(v => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-4 hover:text-ink-2 transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full h-11 text-[14px] mt-1">
              {loading
                ? <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </span>
                : <span className="flex items-center gap-2">Sign in <ArrowRight size={15} /></span>}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border dark:bg-[#1E293B]" />
            <span className="text-[11px] text-ink-4 font-medium">Try a demo account</span>
            <div className="flex-1 h-px bg-border dark:bg-[#1E293B]" />
          </div>

          {/* Demo buttons */}
          <div className="grid grid-cols-2 gap-2.5">
            {DEMO.map(d => (
              <button key={d.role} onClick={() => fill(d.user, d.pass)}
                className="group flex items-center gap-2.5 h-11 px-3.5 rounded-xl border-2 border-border dark:border-[#1E293B] hover:border-brand-400 dark:hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/15 transition-all duration-150">
                <div className={`w-6 h-6 ${d.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <d.icon size={13} className="text-white" />
                </div>
                <span className="text-[12px] font-semibold text-ink-2 dark:text-[#CBD5E1] group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {d.label}
                </span>
              </button>
            ))}
          </div>
          <p className="text-center text-[11px] text-ink-4 mt-3">Click to auto-fill credentials</p>
        </div>
      </div>
    </div>
  )
}

