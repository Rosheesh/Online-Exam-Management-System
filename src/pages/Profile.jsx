import { useState } from 'react'
import { CheckCircle2, RotateCcw, Save, UserRound } from 'lucide-react'
import { useOEMS } from '../context/OEMSContext'

export default function Profile() {
  const { profile, updateProfile, resetDemo } = useOEMS()

  const [form, setForm] = useState(profile)
  const [saved, setSaved] = useState(false)

  const change = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
    setSaved(false)
  }

  const submit = (e) => {
    e.preventDefault()
    updateProfile(form)
    setSaved(true)
  }

  const reset = () => {
    if (
      window.confirm(
        'Reset all OEMS demo data, including examination submissions?'
      )
    ) {
      resetDemo()

      setForm({
        name: 'Rosish Dahal',
        email: 'student@example.com',
        studentId: 'OEMS-2026-014',
        course: 'BSc. Computer Science',
        semester: '4th Semester'
      })

      setSaved(false)
    }
  }

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">ACCOUNT SETTINGS</span>
          <h1>My profile</h1>
          <p>
            View and update your student account information.
          </p>
        </div>
      </div>

      <div className="profile-layout">
        <aside className="profile-summary">
          <div className="profile-avatar">
            <UserRound size={34} />
          </div>

          <h2>{profile.name}</h2>
          <p>{profile.email}</p>

          <span className="status-pill info">
            Student account
          </span>

          <div className="profile-summary-line">
            <span>Student ID</span>
            <strong>{profile.studentId}</strong>
          </div>

          <div className="profile-summary-line">
            <span>Programme</span>
            <strong>{profile.course}</strong>
          </div>
        </aside>

        <form className="profile-form" onSubmit={submit}>
          <div className="form-heading">
            <div>
              <h2>Personal information</h2>
              <p>
                Update the details associated with your student account.
              </p>
            </div>
          </div>

          <div className="form-grid">
            <label>
              Full name
              <input
                name="name"
                value={form.name}
                onChange={change}
                required
              />
            </label>

            <label>
              Email address
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={change}
                required
              />
            </label>

            <label>
              Student ID
              <input
                name="studentId"
                value={form.studentId}
                onChange={change}
                required
              />
            </label>

            <label>
              Course / Programme
              <input
                name="course"
                value={form.course}
                onChange={change}
                required
              />
            </label>

            <label>
              Semester
              <input
                name="semester"
                value={form.semester}
                onChange={change}
                required
              />
            </label>
          </div>

          <div className="form-footer">
            {saved && (
              <span className="saved-message">
                <CheckCircle2 size={16} />
                Profile saved
              </span>
            )}

            <button className="btn btn-primary" type="submit">
              <Save size={16} />
              Save changes
            </button>
          </div>
        </form>
      </div>

      <div className="reset-card">
        <div>
          <strong>Reset demonstration data</strong>
          <p>
            Restore the sample student profile and remove saved exam
            attempts from this browser.
          </p>
        </div>

        <button className="btn btn-danger-outline" onClick={reset}>
          <RotateCcw size={15} />
          Reset demo data
        </button>
      </div>
    </div>
  )
}