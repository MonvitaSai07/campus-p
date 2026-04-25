import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../contexts/AuthContext'

const COINS_PER_CORRECT   = 10   // practice test: per correct MCQ
const COINS_FULL_MARKS    = 50   // bonus if 100% on any test
const COINS_CLASS_TEST_FULL = 100 // bonus for full marks on a class/teacher test

const BADGES = [
  { id: 'bronze', label: 'Bronze',   threshold: 100,  emoji: '🥉', color: 'text-amber-600',  bg: 'bg-amber-50 dark:bg-amber-900/20',  border: 'border-amber-300' },
  { id: 'silver', label: 'Silver',   threshold: 1000, emoji: '🥈', color: 'text-slate-500',  bg: 'bg-slate-50 dark:bg-slate-800/40',  border: 'border-slate-300' },
  { id: 'gold',   label: 'Gold',     threshold: 2500, emoji: '🥇', color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20', border: 'border-yellow-300' },
]

function getKey(userId) { return `cp-gamification-${userId}` }

function defaultState() {
  return {
    coins: 0,
    totalCoinsEarned: 0,
    streak: 0,
    lastPracticeDate: null,
    practiceHistory: [],   // [{ date, testId, testTitle, correct, total, coinsEarned, type }]
    earnedBadges: [],      // badge ids
  }
}

export function useGamification() {
  const { user } = useAuth()
  const [state, setState] = useState(defaultState)

  // Load from localStorage
  useEffect(() => {
    if (!user?.id) return
    const raw = localStorage.getItem(getKey(user.id))
    if (raw) {
      try { setState(JSON.parse(raw)) } catch { setState(defaultState()) }
    } else {
      setState(defaultState())
    }
  }, [user?.id])

  const save = useCallback((next) => {
    if (!user?.id) return
    localStorage.setItem(getKey(user.id), JSON.stringify(next))
    setState(next)
  }, [user?.id])

  // Compute current badge tier
  const currentBadge = BADGES.slice().reverse().find(b => state.totalCoinsEarned >= b.threshold) || null
  const nextBadge    = BADGES.find(b => state.totalCoinsEarned < b.threshold) || null

  // Update streak based on today's date
  const updateStreak = useCallback((current) => {
    const today = new Date().toISOString().split('T')[0]
    if (current.lastPracticeDate === today) return current  // already practiced today

    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yStr = yesterday.toISOString().split('T')[0]

    const newStreak = current.lastPracticeDate === yStr ? current.streak + 1 : 1
    return { ...current, streak: newStreak, lastPracticeDate: today }
  }, [])

  /**
   * Call this after a practice/online test is submitted.
   * @param {object} opts
   * @param {string} opts.testId
   * @param {string} opts.testTitle
   * @param {number} opts.correctCount  - number of correct MCQ answers
   * @param {number} opts.totalQuestions
   * @param {number} opts.score         - actual score
   * @param {number} opts.totalMarks
   * @param {'practice'|'class'} opts.type
   */
  const recordTestResult = useCallback((opts) => {
    const { testId, testTitle, correctCount, totalQuestions, score, totalMarks, type = 'practice' } = opts

    let coinsEarned = correctCount * COINS_PER_CORRECT

    // Full marks bonus
    if (score === totalMarks && totalMarks > 0) {
      coinsEarned += type === 'class' ? COINS_CLASS_TEST_FULL : COINS_FULL_MARKS
    }

    setState(prev => {
      let next = { ...prev }

      // Streak
      next = updateStreak(next)

      // Coins
      next.coins            = (next.coins || 0) + coinsEarned
      next.totalCoinsEarned = (next.totalCoinsEarned || 0) + coinsEarned

      // History entry
      const today = new Date().toISOString().split('T')[0]
      next.practiceHistory = [
        {
          date: today,
          testId,
          testTitle,
          correct: correctCount,
          total: totalQuestions,
          score,
          totalMarks,
          coinsEarned,
          type,
        },
        ...(next.practiceHistory || []),
      ].slice(0, 100) // keep last 100

      // Badge unlocks
      const earned = new Set(next.earnedBadges || [])
      BADGES.forEach(b => {
        if (next.totalCoinsEarned >= b.threshold) earned.add(b.id)
      })
      next.earnedBadges = [...earned]

      save(next)
      return next
    })

    return coinsEarned
  }, [save, updateStreak])

  // Stats helpers
  const totalPracticeTests = state.practiceHistory?.filter(h => h.type === 'practice').length || 0
  const totalClassTests    = state.practiceHistory?.filter(h => h.type === 'class').length || 0
  const avgScore = state.practiceHistory?.length
    ? Math.round(state.practiceHistory.reduce((s, h) => s + (h.score / h.totalMarks) * 100, 0) / state.practiceHistory.length)
    : 0

  // Days practiced in last 30 days
  const last30 = (() => {
    const days = new Set((state.practiceHistory || []).map(h => h.date))
    const result = []
    for (let i = 29; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i)
      const str = d.toISOString().split('T')[0]
      result.push({ date: str, practiced: days.has(str) })
    }
    return result
  })()

  return {
    coins:             state.coins || 0,
    totalCoinsEarned:  state.totalCoinsEarned || 0,
    streak:            state.streak || 0,
    practiceHistory:   state.practiceHistory || [],
    earnedBadges:      state.earnedBadges || [],
    currentBadge,
    nextBadge,
    BADGES,
    totalPracticeTests,
    totalClassTests,
    avgScore,
    last30,
    recordTestResult,
  }
}
