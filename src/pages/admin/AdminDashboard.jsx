import { demoStudents, demoFees, demoAttendance, demoGrades } from '../../services/mockData'
import { Users, CreditCard, AlertTriangle, TrendingUp, CheckCircle, Clock } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts'

export default function AdminDashboard() {
  const totalStudents  = demoStudents.length
  const lowAttendance  = demoStudents.filter(s => s.attendance_percentage < 75).length
  const allFees        = demoFees
  const totalRevenue   = allFees.filter(f => f.status === 'PAID').reduce((s,f) => s+f.amount, 0)
  const overdueCount   = allFees.filter(f => f.status === 'OVERDUE').length
  const pendingCount   = allFees.filter(f => f.status === 'PENDING').length

  // Class distribution
  const classDist = ['9','10','11'].map(cls => ({
    class: `Class ${cls}`,
    count: demoStudents.filter(s => s.class === cls).length,
  }))

  // Avg grade per student for bar chart
  const gradeData = demoStudents.map(s => {
    const sg = demoGrades.filter(g => g.student_id === s.id)
    return { name: s.name.split(' ')[0], avg: sg.length ? Math.round(sg.reduce((a,g)=>a+g.score,0)/sg.length) : 0 }
  })

  // Fee pie
  const feePie = [
    { name:'Paid',    value: allFees.filter(f=>f.status==='PAID').length,    color:'#10B981' },
    { name:'Pending', value: allFees.filter(f=>f.status==='PENDING').length, color:'#F59E0B' },
    { name:'Overdue', value: allFees.filter(f=>f.status==='OVERDUE').length, color:'#EF4444' },
  ]

  // Recent alerts
  const alerts = demoStudents
    .filter(s => s.attendance_percentage < 75)
    .map(s => ({ type:'attendance', msg:`${s.name} — attendance ${s.attendance_percentage}%`, color:'red' }))
  const overdueStudents = [...new Set(demoFees.filter(f=>f.status==='OVERDUE').map(f=>f.student_id))]
    .map(id => demoStudents.find(s=>s.id===id))
    .filter(Boolean)
    .map(s => ({ type:'fee', msg:`${s.name} — fee overdue`, color:'amber' }))

  return (
    <div className="space-y-5 fade-in max-w-6xl">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label:'Total Students', value:totalStudents, icon:Users,         color:'bg-[#EEF2FF] text-[#5B5FEF]',  sub:'Enrolled' },
          { label:'Revenue Collected', value:`₹${(totalRevenue/1000).toFixed(0)}K`, icon:CreditCard, color:'bg-[#DCFCE7] text-[#16A34A]', sub:'This year' },
          { label:'Low Attendance',  value:lowAttendance, icon:AlertTriangle, color:'bg-[#FEE2E2] text-[#DC2626]',  sub:'Below 75%' },
          { label:'Overdue Fees',    value:overdueCount,  icon:Clock,         color:'bg-[#FEF9C3] text-[#CA8A04]',  sub:`${pendingCount} pending` },
        ].map(s => (
          <div key={s.label} className="card">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF] font-medium">{s.label}</p>
                <p className="text-[24px] font-bold text-[#111827] dark:text-[#F0F0F0] mt-0.5">{s.value}</p>
                <p className="text-[11px] text-[#9CA3AF] mt-0.5">{s.sub}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${s.color}`}>
                <s.icon size={17} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Grade bar chart */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[15px] font-bold text-[#111827] dark:text-[#F0F0F0]">Student Performance</p>
            <span className="badge-indigo text-[11px]">Avg Grades</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={gradeData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F4F5F7" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize:11, fill:'#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0,100]} tick={{ fontSize:11, fill:'#9CA3AF' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background:'#fff', border:'1px solid #E5E7EB', borderRadius:10, fontSize:12 }} />
              <Bar dataKey="avg" radius={[6,6,0,0]}
                fill="#5B5FEF"
                label={{ position:'top', fontSize:10, fill:'#9CA3AF' }} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Fee pie */}
        <div className="card">
          <p className="text-[15px] font-bold text-[#111827] dark:text-[#F0F0F0] mb-4">Fee Status</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={feePie} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {feePie.map((e,i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background:'#fff', border:'1px solid #E5E7EB', borderRadius:10, fontSize:12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {feePie.map(f => (
              <div key={f.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor:f.color }} />
                  <span className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">{f.name}</span>
                </div>
                <span className="text-[12px] font-semibold text-[#111827] dark:text-[#F0F0F0]">{f.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Alerts */}
        <div className="card">
          <p className="text-[15px] font-bold text-[#111827] dark:text-[#F0F0F0] mb-3 flex items-center gap-2">
            <AlertTriangle size={15} className="text-red-500" /> Alerts
          </p>
          <div className="space-y-2">
            {[...alerts, ...overdueStudents].slice(0,5).map((a,i) => (
              <div key={i} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl ${a.color==='red' ? 'bg-red-50 dark:bg-red-900/15' : 'bg-amber-50 dark:bg-amber-900/15'}`}>
                <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${a.color==='red'?'bg-red-500':'bg-amber-500'}`} />
                <p className={`text-[13px] font-medium ${a.color==='red'?'text-red-700 dark:text-red-400':'text-amber-700 dark:text-amber-400'}`}>{a.msg}</p>
              </div>
            ))}
            {alerts.length === 0 && overdueStudents.length === 0 && (
              <div className="flex items-center gap-2 text-green-600 py-2">
                <CheckCircle size={15} />
                <p className="text-[13px] font-medium">All students are on track</p>
              </div>
            )}
          </div>
        </div>

        {/* Class distribution */}
        <div className="card">
          <p className="text-[15px] font-bold text-[#111827] dark:text-[#F0F0F0] mb-3 flex items-center gap-2">
            <Users size={15} className="text-[#5B5FEF]" /> Class Distribution
          </p>
          <div className="space-y-3">
            {classDist.map(c => (
              <div key={c.class}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[13px] font-medium text-[#374151] dark:text-[#D1D5DB]">{c.class}</span>
                  <span className="text-[13px] font-bold text-[#5B5FEF]">{c.count} students</span>
                </div>
                <div className="h-2 bg-surface-3 dark:bg-[#1E293B] rounded-full overflow-hidden">
                  <div className="h-full bg-[#5B5FEF] rounded-full" style={{ width:`${(c.count/totalStudents)*100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

