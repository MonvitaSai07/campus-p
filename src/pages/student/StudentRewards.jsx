import { useGamification } from '../../hooks/useGamification'
import { Coins, Flame, Trophy, Star, TrendingUp, BookOpen, CheckCircle } from 'lucide-react'

export default function StudentRewards() {
  const {
    coins, totalCoinsEarned, streak,
    currentBadge, nextBadge, BADGES,
    earnedBadges, totalPracticeTests, totalClassTests,
    avgScore, last30, practiceHistory,
  } = useGamification()

  const progressToNext = nextBadge
    ? Math.min(100, Math.round((totalCoinsEarned / nextBadge.threshold) * 100))
    : 100

  return (
    <div className="space-y-6 fade-in max-w-4xl">
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Trophy size={20} className="text-yellow-500" /> Rewards & Progress
        </h2>
        <p className="text-sm text-gray-400 mt-0.5">Earn coins by practicing daily and acing your tests</p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          {
            label: 'Coins',
            value: coins,
            icon: Coins,
            color: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600',
            suffix: '🪙',
          },
          {
            label: 'Day Streak',
            value: streak,
            icon: Flame,
            color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-500',
            suffix: '🔥',
          },
          {
            label: 'Practice Tests',
            value: totalPracticeTests,
            icon: BookOpen,
            color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600',
            suffix: '',
          },
          {
            label: 'Avg Score',
            value: `${avgScore}%`,
            icon: TrendingUp,
            color: 'bg-green-50 dark:bg-green-900/20 text-green-600',
            suffix: '',
          },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <div className={`w-10 h-10 ${s.color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
              <s.icon size={18} />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{s.value} {s.suffix}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Badge progress */}
      <div className="card">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Star size={16} className="text-yellow-500" /> Badge Progress
        </h3>
        <div className="flex items-center gap-4 flex-wrap mb-5">
          {BADGES.map(b => {
            const unlocked = earnedBadges.includes(b.id)
            return (
              <div key={b.id} className={`flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl border-2 transition-all ${
                unlocked
                  ? `${b.bg} ${b.border}`
                  : 'bg-gray-50 dark:bg-gray-800/40 border-gray-200 dark:border-gray-700 opacity-40'
              }`}>
                <span className="text-3xl">{b.emoji}</span>
                <span className={`text-xs font-bold ${unlocked ? b.color : 'text-gray-400'}`}>{b.label}</span>
                <span className="text-[10px] text-gray-400">{b.threshold} coins</span>
                {unlocked && <span className="text-[10px] text-green-500 font-semibold">Unlocked ✓</span>}
              </div>
            )
          })}
        </div>

        {nextBadge ? (
          <div>
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
              <span>Progress to {nextBadge.emoji} {nextBadge.label}</span>
              <span className="font-semibold">{totalCoinsEarned} / {nextBadge.threshold} coins</span>
            </div>
            <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 transition-all duration-700"
                style={{ width: `${progressToNext}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-1.5">
              {nextBadge.threshold - totalCoinsEarned} more coins to unlock {nextBadge.label}
            </p>
          </div>
        ) : (
          <div className="text-center py-3">
            <p className="text-sm font-semibold text-yellow-500">🏆 All badges unlocked! You're a legend.</p>
          </div>
        )}
      </div>

      {/* 30-day streak calendar */}
      <div className="card">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Flame size={16} className="text-orange-500" /> 30-Day Practice Calendar
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {last30.map(({ date, practiced }) => (
            <div
              key={date}
              title={date}
              className={`w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-medium transition-all ${
                practiced
                  ? 'bg-orange-400 text-white shadow-sm'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
              }`}
            >
              {new Date(date + 'T00:00:00').getDate()}
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-3">
          Orange = practiced that day · Current streak: <span className="font-bold text-orange-500">{streak} day{streak !== 1 ? 's' : ''} 🔥</span>
        </p>
      </div>

      {/* How to earn coins */}
      <div className="card bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border border-indigo-100 dark:border-indigo-800">
        <h3 className="font-semibold text-indigo-700 dark:text-indigo-300 mb-3 flex items-center gap-2">
          <Coins size={16} /> How to Earn Coins
        </h3>
        <div className="space-y-2 text-sm">
          {[
            { label: 'Each correct MCQ in a practice test', coins: '+10 🪙' },
            { label: 'Full marks on a practice test (bonus)', coins: '+50 🪙' },
            { label: 'Full marks on a class test (bonus)', coins: '+100 🪙' },
          ].map(r => (
            <div key={r.label} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <CheckCircle size={13} className="text-indigo-500" /> {r.label}
              </span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">{r.coins}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      {practiceHistory.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-2">
            {practiceHistory.slice(0, 10).map((h, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${
                    h.type === 'class'
                      ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600'
                      : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600'
                  }`}>
                    {h.type === 'class' ? '📝' : '📚'}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{h.testTitle}</p>
                    <p className="text-xs text-gray-400">
                      {h.score}/{h.totalMarks} marks · {h.correct}/{h.total} correct · {h.date}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-bold text-yellow-600">+{h.coinsEarned} 🪙</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {practiceHistory.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-4xl mb-3">🎯</p>
          <p className="text-gray-500 dark:text-gray-400 font-medium">No activity yet</p>
          <p className="text-sm text-gray-400 mt-1">Complete a practice test to start earning coins!</p>
        </div>
      )}
    </div>
  )
}
