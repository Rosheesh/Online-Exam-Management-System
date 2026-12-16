import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Examinations from './pages/Examinations'
import TakeExam from './pages/TakeExam'
import Results from './pages/Results'
import ResultDetail from './pages/ResultDetail'
import Profile from './pages/Profile'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/examinations" element={<Examinations />} />
        <Route path="/exam/:examId" element={<TakeExam />} />
        <Route path="/results" element={<Results />} />
        <Route path="/results/:attemptId" element={<ResultDetail />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}