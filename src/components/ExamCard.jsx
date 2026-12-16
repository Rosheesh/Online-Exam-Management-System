import { ArrowUpRight, Clock3, FileQuestion } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ExamCard({ exam, compact = false }) {
  return (
    <article className={`exam-card ${compact ? 'exam-card-compact' : ''}`}>
      <div className="exam-card-top">
        <div className="subject-icon">
          <FileQuestion size={20} />
        </div>
        <span className="exam-code">{exam.code}</span>
      </div>

      <div className="exam-subject">{exam.subject}</div>

      <h3>{exam.title}</h3>

      <div className="exam-meta">
        <span>
          <Clock3 size={15} /> {exam.duration} minutes
        </span>
        <span>
          <FileQuestion size={15} /> {exam.questions.length} questions
        </span>
      </div>

      <Link className="text-link" to={`/exam/${exam.id}`}>
        View examination <ArrowUpRight size={16} />
      </Link>
    </article>
  )
}