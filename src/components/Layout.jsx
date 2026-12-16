import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="main-column">
        <Topbar onMenu={() => setMenuOpen(true)} />
        <main className="page-content"><Outlet /></main>
        <footer className="footer">© 2026 OEMS · Online Examination Management System 
          <span>Student Portal Prototype</span></footer>
      </div>
    </div>
  )
}