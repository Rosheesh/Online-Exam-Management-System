import { Bell, Menu, Search } from 'lucide-react'
import { useOEMS } from '../context/OEMSContext'

export default function Topbar({ onMenu }) {
  const { profile } = useOEMS()

  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <header className="topbar">
      <button
        className="icon-button menu-button"
        onClick={onMenu}
        aria-label="Open menu"
      >
        <Menu size={21} />
      </button>

      <div className="topbar-search">
        <Search size={17} />
        <span>Student examination portal</span>
      </div>

      <div className="topbar-actions">
        <span className="demo-label">DEMO ACCOUNT</span>

        <button
          className="icon-button notification-button"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <i />
        </button>

        <div className="avatar">{initials || 'ST'}</div>

        <div className="topbar-user">
          <strong>{profile.name}</strong>
          <span>Student</span>
        </div>
      </div>
    </header>
  )
}