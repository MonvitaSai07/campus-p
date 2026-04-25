export default function StatCard({ title, value, subtitle, icon: Icon, color = 'brand', trend, onClick }) {
  const palette = {
    brand:   'bg-brand-50  dark:bg-brand-900/20  text-brand-600  dark:text-brand-400',
    green:   'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
    yellow:  'bg-amber-50  dark:bg-amber-900/20  text-amber-600  dark:text-amber-400',
    red:     'bg-red-50    dark:bg-red-900/20    text-red-600    dark:text-red-400',
    purple:  'bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400',
    blue:    'bg-blue-50   dark:bg-blue-900/20   text-blue-600   dark:text-blue-400',
  }
  return (
    <div onClick={onClick} className={`card fade-in ${onClick ? 'cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-200' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-semibold text-ink-4 dark:text-[#475569] uppercase tracking-wider">{title}</p>
          <p className="text-[26px] font-bold text-ink dark:text-[#E2E8F0] mt-1 leading-tight">{value}</p>
          {subtitle && <p className="text-[11px] text-ink-4 mt-0.5">{subtitle}</p>}
          {trend !== undefined && (
            <p className={`text-[11px] mt-1 font-semibold flex items-center gap-1 ${trend > 0 ? 'text-success' : 'text-danger'}`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% vs last month
            </p>
          )}
        </div>
        {Icon && (
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${palette[color]}`}>
            <Icon size={18} />
          </div>
        )}
      </div>
    </div>
  )
}

