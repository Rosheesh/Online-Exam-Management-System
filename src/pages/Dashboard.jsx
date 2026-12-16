import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Clock3,
  ClipboardList,
  GraduationCap
} from 'lucide-react'

import { Link } from 'react-router-dom'
import { useOEMS } from '../context/OEMSContext'

import StatCard from '../components/StatCard'
import ExamCard from '../components/ExamCard'
import EmptyState from '../components/EmptyState'

export default function Dashboard() {
  const { profile, exams, attempts } = useOEMS()

  const average = attempts.length
    ? `${Math.round(
        attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length
      )}%`
    : '—'

  const firstName = profile.name.split(' ')[0] || 'Student'

  return (
    <div className="page-stack">

      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="eyebrow">STUDENT OVERVIEW</span>

          <h1>
            Welcome back, {firstName} <span>👋</span>
          </h1>

          <p>
            Here is your examination activity and the latest updates from
            your student portal.
          </p>

          <div className="welcome-id">
            <GraduationCap size={16} />
            {profile.studentId}
            <span>•</span>
            {profile.course}
          </div>
        </div>

        <div className="welcome-art">
          <div className="art-circle">
            <BookOpenCheck size={48} />
          </div>

          <div className="art-chip">Your learning journey</div>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard
          label="Available exams"
          value={exams.length}
          note="Ready to attempt"
          icon={ClipboardList}
          tone="blue"
        />

        <StatCard
          label="Exams submitted"
          value={attempts.length}
          note="Completed attempts"
          icon={CheckCircle2}
          tone="green"
        />

        <StatCard
          label="Average score"
          value={average}
          note="Across submitted exams"
          icon={BookOpenCheck}
          tone="purple"
        />

        <StatCard
          label="Upcoming activity"
          value="Open"
          note="Check available exams"
          icon={Clock3}
          tone="orange"
        />
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span className="eyebrow">GET STARTED</span>
            <h2>Available examinations</h2>
            <p>
              Choose an examination to review its details and begin.
            </p>
          </div>

          <Link to="/examinations" className="text-link">
            View all exams <ArrowRight size={16} />
          </Link>
        </div>

        <div className="exam-grid">
          {exams.slice(0, 3).map((exam) => (
            <ExamCard key={exam.id} exam={exam} compact />
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span className="eyebrow">RECENT ACTIVITY</span>
            <h2>Recent submissions</h2>
          </div>

          <Link to="/results" className="text-link">
            View results <ArrowRight size={16} />
          </Link>
        </div>

        {attempts.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Examination</th>
                  <th>Submitted</th>
                  <th>Score</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {attempts.slice(0, 4).map((a) => (
                  <tr key={a.id}>
                    <td>
                      <strong>{a.examTitle}</strong>
                      <small>{a.subject}</small>
                    </td>

                    <td>
                      {new Date(a.submittedAt).toLocaleDateString()}
                    </td>

                    <td>
                      <strong>{a.score}%</strong>
                    </td>

                    <td>
                      <span className="status-pill success">
                        Submitted
                      </span>
                    </td>

                    <td>
                      <Link
                        className="table-link"
                        to={`/results/${a.id}`}
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            title="No submissions yet"
            text="Your completed examinations and scores will appear here."
          />
        )}
      </section>

    </div>
  )
}