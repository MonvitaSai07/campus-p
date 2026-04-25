import { useState } from 'react'
import { Bell, Sun, Moon, Menu, LogOut, Search } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'
import { useAuth } from '../contexts/AuthContext'
import { useNotifications } from '../contexts/NotificationContext'
import NotificationPanel from './NotificationPanel'
import { useNavigate } from 'react-router-dom'

const ROLE_COLOR = {
  student: 'bg-brand-600',
  parent:  'bg-emerald-600',
  teacher: 'bg-violet-600',
  admin:   'bg-rose-600',
}

export default function Topbar({ onMenuClick, title }) {
  const { dark, toggle } = useTheme()
  const { user, logout } = useAuth()
  const { unreadCount }  = useNotifications()
  const [showNotif, setShowNotif] = useState(false)
  const navigate = useNavigate()

  const avatarColor = ROLE_COLOR[user?.role] || 'bg-brand-600'
  const initials    = user?.username?.slice(0, 2).toUpperCase() || 'U'

  return (
    <header className="h-14 bg-surface dark:bg-[#111827] border-b border-border dark:border-[#1E293B] flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30 backdrop-blur-sm bg-surface/95 dark:bg-[#111827]/95">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden btn-ghost p-2">
          <Menu size={18} />
        </button>
        <h1 className="text-[15px] font-bold text-ink dark:text-[#E2E8F0]">{title}</h1>
      </div>

      <div className="flex items-center gap-1">
        {/* Theme */}
        <button onClick={toggle} className="btn-ghost p-2" title={dark ? 'Light mode' : 'Dark mode'}>
          {dark
            ? <Sun size={16} className="text-ink-4" />
            : <Moon size={16} className="text-ink-3" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button onClick={() => setShowNotif(v => !v)} className="btn-ghost p-2 relative">
            <Bell size={16} className="text-ink-3 dark:text-[#94A3B8]" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full ring-2 ring-surface dark:ring-[#111827]" />
            )}
          </button>
          {showNotif && <NotificationPanel onClose={() => setShowNotif(false)} />}
        </div>

        <div className="w-px h-5 bg-border dark:bg-[#1E293B] mx-1" />

        {/* User */}
        <div className="flex items-center gap-2.5">
          <div className={`w-7 h-7 rounded-full ${avatarColor} flex items-center justify-center text-white text-[11px] font-bold`}>
            {initials}
          </div>
          <div className="hidden sm:block">
            <p className="text-[12px] font-semibold text-ink dark:text-[#E2E8F0] leading-tight">{user?.username}</p>
            <p className="text-[10px] text-ink-4 capitalize">{user?.role}</p>
          </div>
        </div>

        <button onClick={() => { logout(); navigate('/login') }}
          className="btn-ghost p-2 ml-1 hover:text-danger" title="Sign out">
          <LogOut size={15} />
        </button>
      </div>
    </header>
  )
}

