import React, { useState, useMemo, useCallback } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ActivityLog from './pages/ActivityLog'
import Approvals from './pages/Approvals'
import Policies from './pages/Policies'
import Simulation from './pages/Simulation'
import Agents from './pages/Agents'
import Integrations from './pages/Integrations'
import Settings from './pages/Settings'
import AgentProfile from './pages/AgentProfile'
import NotFound from './pages/NotFound'

export const AppContext = React.createContext(null)

function AppShellRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/activity" element={<ActivityLog />} />
        <Route path="/approvals" element={<Approvals />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/agents/:id" element={<AgentProfile />} />
        <Route path="/policies" element={<Policies />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/integrations" element={<Integrations />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

function RequireAuth({ children }) {
  const { authed } = React.useContext(AppContext)
  const location = useLocation()
  if (!authed) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  return children
}

export default function App() {
  const [authed, setAuthed] = useState(false)

  const login = useCallback((email, password) => {
    if (email && password) {
      setAuthed(true)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    setAuthed(false)
  }, [])

  const contextValue = useMemo(
    () => ({ authed, login, logout }),
    [authed, login, logout]
  )

  return (
    <AppContext.Provider value={contextValue}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            <RequireAuth>
              <AppShellRoutes />
            </RequireAuth>
          }
        />
      </Routes>
    </AppContext.Provider>
  )
}
