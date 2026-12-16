import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Send
} from 'lucide-react'

import { useOEMS } from '../context/OEMSContext'

export default function TakeExam() {
  const { examId } = useParams()
  const navigate = useNavigate()
  const { exams, submitAttempt, attempts } = useOEMS()

  const exam = exams.find((e) => e.id === examId)

  const [answers, setAnswers] = useState({})
  const [current, setCurrent] = useState(0)
  const [seconds, setSeconds] = useState((exam?.duration || 0) * 60)
  const [confirm, setConfirm] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [attemptId, setAttemptId] = useState(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!started || submitted || !exam) return

    const timer = setInterval(
      () => setSeconds((s) => Math.max(0, s - 1)),
      1000
    )

    return () => clearInterval(timer)
  }, [started, submitted, exam])

  useEffect(() => {
    if (seconds === 0 && started && !submitted) finish()
  }, [seconds, started, submitted])

  const question = exam?.questions[current]
  const answeredCount = Object.keys(answers).length

  const formattedTime = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

  function finish() {
    if (!exam || submitted) return

    const result = submitAttempt(exam, answers)

    setAttemptId(result.id)
    setSubmitted(true)
    setConfirm(false)
  }

  if (!exam) {
    return (
      <div className="empty-state">
        <strong>Examination not found</strong>
        <p>This examination may not exist.</p>

        <button
          className="btn btn-primary"
          onClick={() => navigate('/examinations')}
        >
          Back to examinations
        </button>
      </div>
    )
  }

  if (
    attempts.some((a) => a.examId === exam.id) &&
    !started &&
    !submitted
  ) {
    return (
      <div className="page-stack">
        <div className="page-heading">
          <div>
            <span className="eyebrow">EXAMINATION</span>
            <h1>{exam.title}</h1>
            <p>
              You have already submitted this sample examination.
            </p>
          </div>
        </div>

        <div className="notice-card">
          <CheckCircle2 />

          <div>
            <strong>Attempt already submitted</strong>
            <p>
              Review your saved result in the My Results section.
            </p>
          </div>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => navigate('/results')}
        >
          View my results
        </button>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="completion-card">
        <div className="completion-icon">
          <CheckCircle2 size={34} />
        </div>

        <span className="eyebrow">SUBMISSION COMPLETE</span>

        <h1>Your examination has been submitted</h1>

        <p>
          Your answers have been recorded in this demo application.
          You can review the score and submission details.
        </p>

        <button
          className="btn btn-primary"
          onClick={() => navigate(`/results/${attemptId}`)}
        >
          View result <ArrowRight size={17} />
        </button>
      </div>
    )
  }

  if (!started) {
    return (
      <div className="page-stack">
        <button
          className="back-link"
          onClick={() => navigate('/examinations')}
        >
          <ArrowLeft size={16} />
          Back to examinations
        </button>

        <div className="page-heading">
          <div>
            <span className="eyebrow">EXAMINATION DETAILS</span>
            <h1>{exam.title}</h1>
            <p>
              {exam.subject} · {exam.code}
            </p>
          </div>

          <span className="status-pill info">Available</span>
        </div>

        <div className="exam-instructions">
          <h2>Before you begin</h2>

          <div className="instruction-grid">
            <div>
              <Clock3 />
              <strong>{exam.duration} minutes</strong>
              <span>Time limit</span>
            </div>

            <div>
              <CheckCircle2 />
              <strong>{exam.questions.length} questions</strong>
              <span>Multiple choice</span>
            </div>

            <div>
              <Send />
              <strong>One submission</strong>
              <span>For this demo account</span>
            </div>
          </div>

          <ul>
            <li>
              Read each question carefully and select one answer.
            </li>
            <li>
              You can move between questions before submitting.
            </li>
            <li>
              A confirmation message appears before final submission.
            </li>
            <li>
              The timer starts when you begin the examination.
            </li>
          </ul>

          <button
            className="btn btn-primary"
            onClick={() => setStarted(true)}
          >
            Start examination <ArrowRight size={17} />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page-stack exam-session">
      <div className="session-header">
        <div>
          <span className="eyebrow">
            {exam.code} · IN PROGRESS
          </span>
          <h1>{exam.title}</h1>
        </div>

        <div className={`timer ${seconds < 60 ? 'timer-warning' : ''}`}>
          <Clock3 size={18} />
          <span>{formattedTime}</span>
        </div>
      </div>

      <div className="progress-track">
        <div
          style={{
            width: `${(answeredCount / exam.questions.length) * 100}%`
          }}
        />
      </div>

      <div className="session-layout">
        <section className="question-panel">
          <div className="question-top">
            <span>
              QUESTION {current + 1} OF {exam.questions.length}
            </span>
            <span>{answeredCount} answered</span>
          </div>

          <h2>{question.question}</h2>

          <div className="answer-list">
            {question.options.map((option, index) => (
              <button
                key={option}
                className={`answer-option ${
                  answers[question.id] === index ? 'selected' : ''
                }`}
                onClick={() =>
                  setAnswers((prev) => ({
                    ...prev,
                    [question.id]: index
                  }))
                }
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>

                <span>{option}</span>

                {answers[question.id] === index && (
                  <CheckCircle2 size={18} />
                )}
              </button>
            ))}
          </div>

          <div className="question-actions">
            <button
              className="btn btn-outline"
              disabled={current === 0}
              onClick={() => setCurrent((v) => v - 1)}
            >
              <ArrowLeft size={16} />
              Previous
            </button>

            {current < exam.questions.length - 1 ? (
              <button
                className="btn btn-primary"
                onClick={() => setCurrent((v) => v + 1)}
              >
                Next question <ArrowRight size={16} />
              </button>
            ) : (
              <button
                className="btn btn-primary"
                onClick={() => setConfirm(true)}
              >
                Review submission <Send size={16} />
              </button>
            )}
          </div>
        </section>

        <aside className="question-nav">
          <strong>Question navigator</strong>
          <p>Select a question to move to it.</p>

          <div className="question-number-grid">
            {exam.questions.map((q, i) => (
              <button
                key={q.id}
                onClick={() => setCurrent(i)}
                className={`${current === i ? 'current' : ''} ${
                  answers[q.id] !== undefined ? 'answered' : ''
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <div className="legend">
            <span>
              <i className="legend-answered" /> Answered
            </span>
            <span>
              <i /> Not answered
            </span>
          </div>

          <button
            className="btn btn-submit"
            onClick={() => setConfirm(true)}
          >
            Submit examination
          </button>
        </aside>
      </div>

      {confirm && (
        <div className="modal-backdrop">
          <div className="confirm-modal">
            <div className="modal-warning">
              <AlertTriangle size={23} />
            </div>

            <h2>Confirm submission?</h2>

            <p>
              You have answered{' '}
              <strong>
                {answeredCount} of {exam.questions.length}
              </strong>{' '}
              questions. Once submitted, you cannot change your answers
              in this demo.
            </p>

            <div className="modal-actions">
              <button
                className="btn btn-outline"
                onClick={() => setConfirm(false)}
              >
                Continue exam
              </button>

              <button
                className="btn btn-primary"
                onClick={finish}
              >
                Confirm and submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}