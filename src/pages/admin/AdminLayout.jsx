import { useState } from 'react'
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, CreditCard, BarChart2,
  GraduationCap, X, Menu, LogOut, Sun, Moon, Bell,
  Megaphone, UserPlus, BookOpen
} from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { useAuth } from '../../contexts/AuthContext'

const nav = [
  { to:'/admin',           label:'Dashboard', icon:LayoutDashboard, end:true },
  { to:'/admin/students',  label:'Students',  icon:Users },
  { to:'/admin/teachers',  label:'Teachers',  icon:BookOpen },
  { to:'/admin/fees',      label:'Fees',      icon:CreditCard },
  { to:'/admin/analytics', label:'Analytics', icon:BarChart2 },
  { to:'/admin/circulars', label:'Circulars', icon:Megaphone },
  { to:'/admin/leads',     label:'Leads',     icon:UserPlus },
]

const titles = {
  '/admin':'Dashboard',      '/admin/students':'Students',
  '/admin/teachers':'Teachers', '/admin/fees':'Fees',
  '/admin/analytics':'Analytics', '/admin/circulars':'Circulars',
  '/admin/leads':'Admissions Leads',
}

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  const { dark, toggle } = useTheme()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const title = titles[location.pathname] || 'Admin'

  return (
    <div className="flex h-screen overflow-hidden bg-surface-3 dark:bg-[#0F0F0F]">
      {open && <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-56 bg-white dark:bg-[#1A1A1A] border-r border-border dark:border-[#1E293B] flex flex-col transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Brand */}
        <div className="flex items-center justify-between px-4 h-14 border-b border-border dark:border-[#1E293B]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-[#5B5FEF] rounded-lg flex items-center justify-center">
              <GraduationCap size={14} className="text-white" />
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#111827] dark:text-[#F0F0F0]">Campus Pocket</p>
              <p className="text-[10px] text-[#5B5FEF] font-semibold">Admin Portal</p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="lg:hidden btn-ghost p-1"><X size={15} /></button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Icon size={15} /> {label}
            </NavLink>
          ))}
        </nav>

        {/* Admin profile */}
        <div className="p-3 border-t border-border dark:border-[#1E293B]">
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-surface-3 dark:bg-[#1E293B]">
            <div className="w-7 h-7 rounded-full bg-[#5B5FEF] flex items-center justify-center text-white text-[11px] font-bold">AD</div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold text-[#111827] dark:text-[#F0F0F0] truncate">{user?.username}</p>
              <p className="text-[10px] text-[#9CA3AF]">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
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
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <div className="w-px h-4 bg-[#EBEBEB] dark:bg-[#1E293B] mx-1" />
            <button onClick={() => { logout(); navigate('/login') }} className="btn-ghost p-2 hover:text-red-500" title="Sign out">
              <LogOut size={15} />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

