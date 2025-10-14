import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'  // 👈 importa el AuthProvider
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Dashboard from './pages/Dashboard/Dashboard'
import Pets from './pages/Pets/PetList'
// import service from './services/api/client'
import AppointmentList from './pages/Appointments/AppointmentList'
import AppointmentDetail from './pages/Appointments/AppointmentDetail'
import AppointmentForm from './pages/Appointments/AppointmentForm'


function App() {
  return (
    <BrowserRouter>
      {/* 👇 Aquí envolvemos TODAS las rutas dentro del AuthProvider */}
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/pets" element={<Pets />} />
          <Route path="/appointments" element={<AppointmentList />} />
          <Route path="/appointments" element={<AppointmentList />} />
  <Route path="/appointments/new" element={<AppointmentForm />} />
  <Route path="/appointments/:id" element={<AppointmentDetail />} />
  <Route path="/appointments/:id/edit" element={<AppointmentForm />} />
          {/* Agrega más rutas según sea necesario */}
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
