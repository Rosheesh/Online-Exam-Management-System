import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { exams } from '../data/exams'

const OEMSContext = createContext(null)
const STORAGE_KEY = 'oems-demo-v1'

const initialState = {
  profile: {
    name: 'Rosish Dahal',
    email: 'student@example.com',
    studentId: 'OEMS-2026-014',
    course: 'BSc. Computer Science',
    semester: '4th Semester'
  },
  attempts: [],
}

function readState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    return saved
      ? { ...initialState, ...JSON.parse(saved) }
      : initialState
  } catch {
    return initialState
  }
}

export function OEMSProvider({ children }) {
  const [state, setState] = useState(readState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const updateProfile = (profile) =>
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...profile }
    }))

  const submitAttempt = (exam, answers) => {
    const correct = exam.questions.filter(
      (q) => answers[q.id] === q.answer
    ).length

    const attempt = {
      id: `ATT-${Date.now()}`,
      examId: exam.id,
      examTitle: exam.title,
      subject: exam.subject,
      submittedAt: new Date().toISOString(),
      total: exam.questions.length,
      correct,
      score: Math.round((correct / exam.questions.length) * 100),
      answers,
      status: 'Submitted',
    }

    setState((prev) => ({
      ...prev,
      attempts: [attempt, ...prev.attempts]
    }))

    return attempt
  }

  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEY)
    setState(initialState)
  }

  const value = useMemo(() => ({
    profile: state.profile,
    attempts: state.attempts,
    exams,
    updateProfile,
    submitAttempt,
    resetDemo,
  }), [state])

  return (
    <OEMSContext.Provider value={value}>
      {children}
    </OEMSContext.Provider>
  )
}

export function useOEMS() {
  const context = useContext(OEMSContext)

  if (!context) {
    throw new Error('useOEMS must be used inside OEMSProvider')
  }

  return context
}