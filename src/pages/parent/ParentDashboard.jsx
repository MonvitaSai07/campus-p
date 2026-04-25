import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { getChildrenOfParent, getFees, getGrades, findStudentByUsername, linkChildToParent } from '../../services/db'
import AttendanceRiskBadge from '../../components/AttendanceRiskBadge'
import StudentDetailModal from '../../components/StudentDetailModal'
import LoadingSpinner from '../../components/LoadingSpinner'
import { CreditCard, BarChart2, CalendarDays, Plus, X, CheckCircle, ChevronRight, AlertTriangle, TrendingUp } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

function Ring({ pct, size=56, stroke=5, color='#6366F1' }) {
  const r=(size-stroke)/2, circ=2*Math.PI*r, offset=circ-(pct/100)*circ
  return (
    <svg width={size} height={size} style={{ transform:'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" strokeWidth={stroke} className="ring-track" />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition:'stroke-dashoffset 1s ease' }} />
    </svg>
  )
}

export default function ParentDashboard() {
  const { profile } = useAuth()
  const [children, setChildren]   = useState([])
  const [childData, setChildData] = useState({})
  const [loading, setLoading]     = useState(true)
  const [showAdd, setShowAdd]     = useState(false)
  const [addUsername, setAddUsername] = useState('')
  const [addError, setAddError]   = useState('')
  const [addSuccess, setAddSuccess] = useState('')
  const [selected, setSelected]   = useState(null)

  const load = async () => {
    if (!profile?.id) return
    const kids = await getChildrenOfParent(profile.id)
    setChildren(kids)
    const data = {}
    await Promise.all(kids.map(async kid => {
      const [fees, grades] = await Promise.all([getFees(kid.id), getGrades(kid.id)])
      data[kid.id] = { fees, grades }
    }))
    setChildData(data)
    setLoading(false)
  }

  useEffect(() => { load() }, [profile?.id])

  const handleAdd = async (e) => {
    e.preventDefault(); setAddError('')
    try {
      const student = await findStudentByUsername(addUsername)
      if (!student) { setAddError('Student not found'); return }
      if (children.find(c => c.id === student.id)) { setAddError('Already linked'); return }
      await linkChildToParent(profile.id, student.id)
      setAddSuccess(`${student.name} added!`)
      setAddUsername('')
      await load()
      setTimeout(() => { setAddSuccess(''); setShowAdd(false) }, 2000)
    } catch (err) { setAddError(err.message) }
  }

  if (loading) return <LoadingSpinner />

  const alerts = [
    ...children.filter(c => c.attendance_percentage < 75).map(c => ({
      type:'att', msg:`${c.name}'s attendance is ${c.attendance_percentage}% — below 75%`
    })),
    ...children.filter(c => (childData[c.id]?.fees||[]).some(f=>f.status==='OVERDUE')).map(c => ({
      type:'fee', msg:`${c.name} has overdue fees — please clear them`
    })),
  ]

  return (
    <div className="space-y-5 fade-in max-w-5xl">

      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 text-white"
        style={{ background:'linear-gradient(135deg, #059669 0%, #0D9488 60%, #10B981 100%)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/5 rounded-full" />
          <div className="absolute -bottom-16 -left-8 w-48 h-48 bg-white/5 rounded-full" />
        </div>
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-white/60 text-[13px]">Parent Portal 👋</p>
            <h2 className="text-[26px] font-bold mt-0.5">{profile?.name?.split(' ')[0]}</h2>
            <p className="text-white/50 text-[12px] mt-1">
              {new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}
            </p>
            <div className="flex items-center gap-2 mt-3">
              <span className="bg-white/15 text-white text-[11px] px-2.5 py-1 rounded-full font-medium">
                {children.length} {children.length===1?'child':'children'} linked
              </span>
              {alerts.length > 0 && (
                <span className="bg-red-400/30 text-white text-[11px] px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
                  <AlertTriangle size={10} /> {alerts.length} alert{alerts.length>1?'s':''}
                </span>
              )}
            </div>
          </div>
          <button onClick={() => setShowAdd(true)}
            className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-[12px] font-semibold px-3.5 py-2 rounded-xl transition-all flex-shrink-0">
            <Plus size={14} /> Add Child
          </button>
        </div>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-2">
          {alerts.map((a, i) => (
            <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${
              a.type==='att'
                ? 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-900/30'
                : 'bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-900/30'
            }`}>
              <AlertTriangle size={14} className={a.type==='att'?'text-danger':'text-warning'} />
              <p className={`text-[13px] font-medium ${a.type==='att'?'text-red-700 dark:text-red-400':'text-amber-700 dark:text-amber-400'}`}>
                {a.msg}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Add child modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-surface dark:bg-[#111827] rounded-2xl border border-border dark:border-[#1E293B] w-full max-w-sm shadow-lg slide-up p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[15px] font-bold text-ink dark:text-[#E2E8F0]">Add Child</p>
              <button onClick={() => setShowAdd(false)} className="btn-ghost p-1.5"><X size={15} /></button>
            </div>
            {addSuccess
              ? <div className="text-center py-6"><CheckCircle size={36} className="text-success mx-auto mb-2" /><p className="font-semibold text-success">{addSuccess}</p></div>
              : <form onSubmit={handleAdd} className="space-y-3">
                  {addError && <p className="text-[12px] text-danger bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-xl">{addError}</p>}
                  <div>
                    <label className="block text-[12px] font-semibold text-ink-2 dark:text-[#CBD5E1] mb-1.5">Student username</label>
                    <input value={addUsername} onChange={e => setAddUsername(e.target.value)} className="input" placeholder="e.g. priya.sharma" required />
                  </div>
                  <p className="text-[11px] text-ink-4">Try: priya.sharma</p>
                  <button type="submit" className="btn-primary w-full">Verify & Add</button>
                </form>
            }
          </div>
        </div>
      )}

      {selected && <StudentDetailModal student={selected} onClose={() => setSelected(null)} />}

      {/* Children cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {children.map(child => {
          const { fees=[], grades=[] } = childData[child.id] || {}
          const avgGrade   = grades.length ? Math.round(grades.reduce((s,g)=>s+g.score,0)/grades.length) : 0
          const hasOverdue = fees.some(f=>f.status==='OVERDUE')
          const hasPending = fees.some(f=>f.status==='PENDING')
          const feeStatus  = hasOverdue?'OVERDUE':hasPending?'PENDING':'PAID'
          const att        = child.attendance_percentage
          const trendData  = grades.slice(-6).map(g=>({ date:g.date?.slice(5), score:g.score }))

          return (
            <div key={child.id} onClick={() => setSelected(child)}
              className="card-hover group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-white text-[16px] font-bold"
                    style={{ background:'linear-gradient(135deg,#6366F1,#8B5CF6)' }}>
                    {child.name[0]}
                  </div>
                  <div>
                    <p className="text-[15px] font-bold text-ink dark:text-[#E2E8F0]">{child.name}</p>
                    <p className="text-[11px] text-ink-4">Class {child.class} · Sec {child.section}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <AttendanceRiskBadge percentage={att} />
                  <ChevronRight size={14} className="text-border dark:text-[#1E293B] group-hover:text-brand-500 transition-colors" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {/* Attendance ring */}
                <div className="flex flex-col items-center justify-center py-3 rounded-xl bg-surface-3 dark:bg-[#1E293B]">
                  <div className="relative">
                    <Ring pct={att} size={48} stroke={5} color={att>=85?'#10B981':att>=75?'#F59E0B':'#EF4444'} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-ink dark:text-[#E2E8F0]">{att}%</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-ink-4 mt-1.5">Attendance</p>
                </div>
                {/* Grade */}
                <div className="flex flex-col items-center justify-center py-3 rounded-xl bg-surface-3 dark:bg-[#1E293B]">
                  <BarChart2 size={15} className="text-brand-500 mb-1" />
                  <p className="text-[17px] font-bold text-ink dark:text-[#E2E8F0]">{avgGrade}%</p>
                  <p className="text-[10px] text-ink-4">Avg Grade</p>
                </div>
                {/* Fee */}
                <div className={`flex flex-col items-center justify-center py-3 rounded-xl ${
                  hasOverdue?'bg-red-50 dark:bg-red-900/15':hasPending?'bg-amber-50 dark:bg-amber-900/15':'bg-emerald-50 dark:bg-emerald-900/15'
                }`}>
                  <CreditCard size={15} className={`mb-1 ${hasOverdue?'text-danger':hasPending?'text-warning':'text-success'}`} />
                  <p className={`text-[10px] font-bold ${hasOverdue?'text-danger':hasPending?'text-warning':'text-success'}`}>{feeStatus}</p>
                  <p className="text-[10px] text-ink-4">Fees</p>
                </div>
              </div>

              {/* Mini trend */}
              {trendData.length > 0 && (
                <div className="h-14">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                      <Line type="monotone" dataKey="score" stroke="#6366F1" strokeWidth={2} dot={false} />
                      <Tooltip contentStyle={{ background:'#fff', border:'1px solid #E4E7EF', borderRadius:8, fontSize:11 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

