import { useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, CalendarDays, BarChart2, CreditCard,
  Clock, FileText, MessageSquare, X, GraduationCap,
  Megaphone, ClipboardList, Bus, HelpCircle, Bot
} from 'lucide-react'
import Topbar from '../../components/Topbar'

const nav = [
  { to:'/parent',            label:'Dashboard',    icon:LayoutDashboard, end:true },
  { to:'/parent/attendance', label:'Attendance',   icon:CalendarDays },
  { to:'/parent/grades',     label:'Grades',       icon:BarChart2 },
  { to:'/parent/fees',       label:'Fees',         icon:CreditCard },
  { to:'/parent/timetable',  label:'Timetable',    icon:Clock },
  { to:'/parent/exams',      label:'Exams',        icon:FileText },
  { to:'/parent/messages',   label:'Messages',     icon:MessageSquare },
  { to:'/parent/circulars',  label:'Circulars',    icon:Megaphone },
  { to:'/parent/requests',   label:'Requests',     icon:ClipboardList },
  { to:'/parent/transport',  label:'Transport',    icon:Bus },
  { to:'/parent/helpdesk',   label:'Helpdesk',     icon:HelpCircle },
  { to:'/parent/bot',        label:'AI Assistant', icon:Bot },
]

const titles = {
  '/parent':'Dashboard', '/parent/attendance':'Attendance',
  '/parent/grades':'Grades', '/parent/fees':'Fees',
  '/parent/timetable':'Timetable', '/parent/exams':'Exams',
  '/parent/messages':'Messages', '/parent/circulars':'Circulars',
  '/parent/requests':'Requests', '/parent/transport':'Transport',
  '/parent/helpdesk':'Helpdesk', '/parent/bot':'AI Assistant',
}

export default function ParentLayout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const title = titles[location.pathname] || 'Parent Portal'

  return (
    <div className="flex h-screen overflow-hidden bg-surface-2 dark:bg-[#0B0F1A]">
      {open && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setOpen(false)} />}

      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-60 bg-surface dark:bg-[#111827] border-r border-border dark:border-[#1E293B] flex flex-col transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between px-4 h-14 border-b border-border dark:border-[#1E293B]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-emerald-600 rounded-xl flex items-center justify-center">
              <GraduationCap size={16} className="text-white" />
            </div>
            <div>
              <p className="text-[13px] font-bold text-ink dark:text-[#E2E8F0]">Campus Pocket</p>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">Parent</p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="lg:hidden btn-ghost p-1.5"><X size={15} /></button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Icon size={15} /> {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-border dark:border-[#1E293B]">
          <div className="px-3 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
            <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">Demo School</p>
            <p className="text-[10px] text-ink-4 mt-0.5">Parent Portal</p>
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

