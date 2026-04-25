import { Bell, X, CheckCheck } from 'lucide-react'
import { useNotifications } from '../contexts/NotificationContext'

const SEV = {
  critical: 'border-l-danger bg-red-50/50 dark:bg-red-900/10',
  warning:  'border-l-warning bg-amber-50/50 dark:bg-amber-900/10',
  info:     'border-l-brand-500 bg-brand-50/50 dark:bg-brand-900/10',
}

export default function NotificationPanel({ onClose }) {
  const { notifications, markRead, markAllRead } = useNotifications()

  return (
    <div className="absolute right-0 top-11 w-80 bg-surface dark:bg-[#111827] rounded-2xl border border-border dark:border-[#1E293B] shadow-lg z-50 scale-in overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border dark:border-[#1E293B]">
        <p className="text-[13px] font-bold text-ink dark:text-[#E2E8F0] flex items-center gap-2">
          <Bell size={14} className="text-brand-500" /> Notifications
        </p>
        <div className="flex items-center gap-2">
          <button onClick={markAllRead} className="text-[11px] text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1 font-medium">
            <CheckCheck size={12} /> All read
          </button>
          <button onClick={onClose} className="btn-ghost p-1"><X size={14} /></button>
        </div>
      </div>
      <div className="max-h-72 overflow-y-auto">
        {notifications.length === 0 && (
          <p className="text-[13px] text-ink-4 text-center py-8">No notifications</p>
        )}
        {notifications.map(n => (
          <div key={n.id} onClick={() => markRead(n.id)}
            className={`border-l-4 px-4 py-3 cursor-pointer hover:bg-surface-3 dark:hover:bg-[#1E293B] transition-colors ${SEV[n.severity] || SEV.info} ${n.read ? 'opacity-50' : ''}`}>
            <p className="text-[12px] text-ink dark:text-[#E2E8F0] font-medium">{n.message}</p>
            {!n.read && <span className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold mt-0.5 block">New</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

