export default function LoadingSpinner({ fullScreen = false, size = 'md' }) {
  const sizes = { sm: 'h-4 w-4 border', md: 'h-7 w-7 border-2', lg: 'h-10 w-10 border-2' }
  const spinner = (
    <div className={`${sizes[size]} animate-spin rounded-full border-border dark:border-[#1E293B] border-t-brand-600`} />
  )
  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-surface-2 dark:bg-[#0B0F1A] gap-3">
        {spinner}
        <p className="text-[12px] text-ink-4 font-medium">Loading...</p>
      </div>
    )
  }
  return <div className="flex items-center justify-center p-10">{spinner}</div>
}

