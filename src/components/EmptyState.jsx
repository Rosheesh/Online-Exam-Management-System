import { ClipboardList } from 'lucide-react'

export default function EmptyState({
  title = 'Nothing here yet',
  text = 'Your activity will appear here when available.'
}) {
  return (
    <div className="empty-state">
      <div>
        <ClipboardList size={25} />
      </div>

      <strong>{title}</strong>
      <p>{text}</p>
    </div>
  )
}