import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react'

import { useOEMS } from '../context/OEMSContext'
import { exams } from '../data/exams'

export default function ResultDetail() {
  const { attemptId } = useParams()
  const { attempts } = useOEMS()

  const attempt = attempts.find((a) => a.id === attemptId)
  const exam = attempt && exams.find((e) => e.id === attempt.examId)

  if (!attempt || !exam) {
    return (
      <div className="empty-state">
        <strong>Result not found</strong>
        <p>
          This submission could not be located in Local Storage.
        </p>
        <Link className="btn btn-primary" to="/results">
          Back to results
        </Link>
      </div>
    )
  }

  return (
    <div className="page-stack">
      <Link to="/results" className="back-link">
        <ArrowLeft size={16} />
        Back to results
      </Link>

      <div className="result-hero">
        <span className="eyebrow">EXAMINATION RESULT</span>

        <h1>{attempt.examTitle}</h1>

        <p>
          {attempt.subject} · Submitted{' '}
          {new Date(attempt.submittedAt).toLocaleString()}
        </p>

        <div className="score-display">
          <strong>{attempt.score}%</strong>
          <span>
            {attempt.correct} correct out of {attempt.total}
          </span>
        </div>

        <span className="status-pill success">
          <CheckCircle2 size={13} />
          Submission recorded
        </span>
      </div>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <h2>Answer review</h2>
            <p>
              Compare your submitted answers with the sample answer key.
            </p>
          </div>
        </div>

        <div className="review-list">
          {exam.questions.map((q, i) => {
            const selected = attempt.answers[q.id]
            const correct = selected === q.answer

            return (
              <article className="review-item" key={q.id}>
                <div className="review-question">
                  <span>QUESTION {i + 1}</span>
                  <strong>{q.question}</strong>
                </div>

                <div
                  className={`review-answer ${
                    correct ? 'review-correct' : 'review-wrong'
                  }`}
                >
                  {correct ? (
                    <CheckCircle2 size={17} />
                  ) : (
                    <XCircle size={17} />
                  )}

                  <span>
                    Your answer:{' '}
                    {selected === undefined
                      ? 'Not answered'
                      : q.options[selected]}
                  </span>
                </div>

                {!correct && (
                  <div className="correct-answer">
                    Correct answer: {q.options[q.answer]}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}