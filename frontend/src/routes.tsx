import React, { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import LoadingSpinner from './components/ui/LoadingSpinner/LoadingSpinner'

// Lazy load pages (paths relative to src/)
const Login = React.lazy(() => import('./pages/Auth/Login'))
const Register = React.lazy(() => import('./pages/Auth/Register'))
const Dashboard = React.lazy(() => import('./pages/Dashboard/Dashboard'))
const PetList = React.lazy(() => import('./pages/Pets/PetList'))
const ServiceSearch = React.lazy(() => import('./pages/Services/ServiceSearch'))
const AppointmentList = React.lazy(() => import('./pages/Appointments/AppointmentList'))

const AppRoutes = () => {
  const { user, loading } = useAuth()

  if (loading) return <LoadingSpinner />

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* Public routes */}
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/dashboard" />}
        />
        <Route
          path="/register"
          element={!user ? <Register /> : <Navigate to="/dashboard" />}
        />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={user ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/pets"
          element={user ? <PetList /> : <Navigate to="/login" />}
        />
        <Route
          path="/services"
          element={user ? <ServiceSearch /> : <Navigate to="/login" />}
        />
        <Route
          path="/appointments"
          element={user ? <AppointmentList /> : <Navigate to="/login" />}
        />
      </Routes>
    </Suspense>
  )
}

export default AppRoutes