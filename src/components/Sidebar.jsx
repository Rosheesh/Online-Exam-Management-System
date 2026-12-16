import { NavLink } from 'react-router-dom'
import {
  BookOpenCheck,
  ClipboardList,
  LayoutDashboard,
  UserRound,
  GraduationCap,
  X
} from 'lucide-react'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/examinations', label: 'Examinations', icon: ClipboardList },
  { to: '/results', label: 'My Results', icon: BookOpenCheck },
  { to: '/profile', label: 'My Profile', icon: UserRound },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <button
          className="mobile-scrim"
          aria-label="Close menu"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">
            <GraduationCap size={23} />
          </div>

          <div>
            <strong>OEMS</strong>
            <span>Student Portal</span>
          </div>

          <button
            className="icon-button sidebar-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        <div className="nav-caption">WORKSPACE</div>

        <nav className="side-nav">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <BookOpenCheck size={18} />
            </div>

            <strong>Need assistance?</strong>

            <p>
              This is a demonstration portal for the OEMS project.
            </p>
          </div>

          <span className="sidebar-version">
            OEMS Student Portal · Demo v1.0
          </span>
        </div>
      </aside>
    </>
  )
}