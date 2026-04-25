import { useState } from 'react'
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, BookOpen, ClipboardList, FileText, Megaphone, Calendar, CalendarDays, GraduationCap, X, Menu, LogOut, Sun, Moon, Bell } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { useAuth } from '../../contexts/AuthContext'

const nav = [
  { to: '/teacher',              label: 'Dashboard',    icon: LayoutDashboard, end: true },
  { to: '/teacher/classrooms',   label: 'Classrooms',   icon: BookOpen },
  { to: '/teacher/attendance',   label: 'Attendance',   icon: CalendarDays },
  { to: '/teacher/assignments',  label: 'Assignments',  icon: ClipboardList },
  { to: '/teacher/tests',        label: 'Tests',        icon: FileText },
  { to: '/teacher/announcements',label: 'Announcements',icon: Megaphone },
  { to: '/teacher/calendar',     label: 'Calendar',     icon: Calendar },
]

const titles = {
  '/teacher': 'Dashboard',            '/teacher/classrooms': 'Classrooms',
  '/teacher/attendance': 'Attendance','/teacher/assignments': 'Assignments',
  '/teacher/tests': 'Tests',          '/teacher/announcements': 'Announcements',
  '/teacher/calendar': 'Calendar',
}

export default function TeacherLayout() {
  const [open, setOpen] = useState(false)
  const { dark, toggle } = useTheme()
  const { user, profile, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const title = titles[location.pathname] || 'Teacher Portal'

  return (
    <div className="flex h-screen overflow-hidden bg-surface-3 dark:bg-[#0F0F0F]">
      {open && <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-56 bg-white dark:bg-[#1A1A1A] border-r border-border dark:border-[#1E293B] flex flex-col transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between px-4 h-14 border-b border-border dark:border-[#1E293B]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center">
              <GraduationCap size={14} className="text-white" />
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#111827] dark:text-[#F0F0F0]">Campus Pocket</p>
              <p className="text-[10px] text-emerald-500 font-semibold">Teacher Portal</p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="lg:hidden btn-ghost p-1"><X size={15} /></button>
        </div>

        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Icon size={15} /> {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-border dark:border-[#1E293B]">
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-surface-3 dark:bg-[#1E293B]">
            <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center text-white text-[11px] font-bold">
              {profile?.name?.[0] || 'T'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold text-[#111827] dark:text-[#F0F0F0] truncate">{profile?.name || user?.username}</p>
              <p className="text-[10px] text-[#9CA3AF]">{profile?.subject || 'Teacher'}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-white dark:bg-[#1A1A1A] border-b border-border dark:border-[#1E293B] flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(true)} className="lg:hidden btn-ghost p-2"><Menu size={17} /></button>
            <h1 className="text-[15px] font-bold text-[#111827] dark:text-[#F0F0F0]">{title}</h1>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={toggle} className="btn-ghost p-2">
              {dark ? <Sun size={16} className="text-[#9CA3AF]" /> : <Moon size={16} className="text-[#6B7280]" />}
            </button>
            <button className="btn-ghost p-2 relative">
              <Bell size={16} className="text-[#6B7280] dark:text-[#9CA3AF]" />
            </button>
            <div className="w-px h-4 bg-[#EBEBEB] dark:bg-[#1E293B] mx-1" />
            <button onClick={() => { logout(); navigate('/login') }} className="btn-ghost p-2 hover:text-red-500">
              <LogOut size={15} />
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 lg:p-6"><Outlet /></main>
      </div>
    </div>
  )
}

