import { Link } from 'react-router-dom'
import { ArrowUpRight, Award, CheckCircle2 } from 'lucide-react'

import { useOEMS } from '../context/OEMSContext'
import EmptyState from '../components/EmptyState'

export default function Results() {
  const { attempts } = useOEMS()

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">ACADEMIC RECORD</span>
          <h1>My results</h1>
          <p>
            Review your examination submissions and scores.
          </p>
        </div>

        <div className="result-total">
          <Award size={18} />
          {attempts.length} submissions
        </div>
      </div>

      {attempts.length ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Examination</th>
                <th>Date submitted</th>
                <th>Score</th>
                <th>Correct answers</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {attempts.map((a) => (
                <tr key={a.id}>
                  <td>
                    <strong>{a.examTitle}</strong>
                    <small>{a.subject}</small>
                  </td>

                  <td>
                    {new Date(a.submittedAt).toLocaleString()}
                  </td>

                  <td>
                    <strong
                      className={
                        a.score >= 50 ? 'score-good' : 'score-low'
                      }
                    >
                      {a.score}%
                    </strong>
                  </td>

                  <td>
                    {a.correct}/{a.total}
                  </td>

                  <td>
                    <span className="status-pill success">
                      <CheckCircle2 size={13} />
                      Submitted
                    </span>
                  </td>

                  <td>
                    <Link
                      className="table-link"
                      to={`/results/${a.id}`}
                    >
                      View <ArrowUpRight size={14} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          title="No results available"
          text="Complete an examination to see your submission record and score here."
        />
      )}
    </div>
  )
}