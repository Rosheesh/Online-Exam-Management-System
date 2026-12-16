import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'

import ExamCard from '../components/ExamCard'
import { useOEMS } from '../context/OEMSContext'

export default function Examinations() {
  const { exams } = useOEMS()

  const [query, setQuery] = useState('')

  const filtered = useMemo(
    () =>
      exams.filter((e) =>
        `${e.title} ${e.subject} ${e.code}`
          .toLowerCase()
          .includes(query.toLowerCase())
      ),
    [exams, query]
  )

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">EXAM CENTRE</span>
          <h1>Available examinations</h1>
          <p>
            Browse the examinations prepared for your student account.
          </p>
        </div>

        <span className="count-badge">
          {exams.length} examinations
        </span>
      </div>

      <div className="search-field">
        <Search size={18} />

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by subject, title or code..."
        />
      </div>

      {filtered.length ? (
        <div className="exam-grid">
          {filtered.map((exam) => (
            <ExamCard key={exam.id} exam={exam} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <strong>No matching examinations</strong>
          <p>Try another search term.</p>
        </div>
      )}
    </div>
  )
}