import { useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, CalendarDays, BarChart2, BookOpen,
  Clock, FileText, CreditCard, HelpCircle, Sparkles,
  X, GraduationCap, ClipboardList, MessageCircle, BookMarked, Trophy
} from 'lucide-react'
import Topbar from '../../components/Topbar'

const nav = [
  { to:'/student',                 label:'Dashboard',      icon:LayoutDashboard, end:true },
  { to:'/student/attendance',      label:'Attendance',     icon:CalendarDays },
  { to:'/student/grades',          label:'Grades',         icon:BarChart2 },
  { to:'/student/timetable',       label:'Timetable',      icon:Clock },
  { to:'/student/exams',           label:'Exams',          icon:FileText },
  { to:'/student/tests',           label:'Online Tests',   icon:ClipboardList },
  { to:'/student/textbook',        label:'Textbook',       icon:BookMarked },
  { to:'/student/study-materials', label:'Study Materials',icon:Sparkles },
  { to:'/student/doubt-solver',    label:'Doubt Solver',   icon:MessageCircle },
  { to:'/student/id-card',         label:'ID Card',        icon:CreditCard },
  { to:'/student/helpdesk',        label:'Helpdesk',       icon:HelpCircle },
  { to:'/student/ai-insights',     label:'AI Insights',    icon:BookOpen },
  { to:'/student/rewards',         label:'Rewards',         icon:Trophy },
]

const titles = {
  '/student':'Dashboard', '/student/attendance':'Attendance',
  '/student/grades':'Grades', '/student/timetable':'Timetable',
  '/student/exams':'Exams', '/student/tests':'Online Tests',
  '/student/textbook':'Textbook', '/student/study-materials':'Study Materials',
  '/student/doubt-solver':'Doubt Solver', '/student/id-card':'ID Card',
  '/student/helpdesk':'Helpdesk', '/student/ai-insights':'AI Insights',
  '/student/rewards':'Rewards',
}

export default function StudentLayout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const title = titles[location.pathname] || 'Student Portal'

  return (
    <div className="flex h-screen overflow-hidden bg-surface-2 dark:bg-[#0B0F1A]">
      {open && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setOpen(false)} />}

      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-60 bg-surface dark:bg-[#111827] border-r border-border dark:border-[#1E293B] flex flex-col transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Brand */}
        <div className="flex items-center justify-between px-4 h-14 border-b border-border dark:border-[#1E293B]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-brand-600 rounded-xl flex items-center justify-center">
              <GraduationCap size={16} className="text-white" />
            </div>
            <div>
              <p className="text-[13px] font-bold text-ink dark:text-[#E2E8F0]">Campus Pocket</p>
              <p className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold">Student</p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="lg:hidden btn-ghost p-1.5"><X size={15} /></button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Icon size={15} /> {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-border dark:border-[#1E293B]">
          <div className="px-3 py-2.5 rounded-xl bg-brand-50 dark:bg-brand-900/20">
            <p className="text-[11px] font-semibold text-brand-600 dark:text-brand-400">Demo School</p>
            <p className="text-[10px] text-ink-4 mt-0.5">Class 10 · Student Portal</p>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar onMenuClick={() => setOpen(true)} title={title} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6"><Outlet /></main>
      </div>
    </div>
  )
}

