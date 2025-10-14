import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button'
import './AppointmentList.css'

const AppointmentList: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all')

  // Simulación de datos (puedes reemplazar luego por una llamada a API)
  const dummyAppointments = [
    {
      id: 1,
      serviceType: 'grooming',
      date: '2025-10-20T14:00:00',
      duration: 60,
      price: 25,
      status: 'pending'
    },
    {
      id: 2,
      serviceType: 'veterinary',
      date: '2025-10-10T10:00:00',
      duration: 30,
      price: 50,
      status: 'completed'
    }
  ]

  const filteredAppointments = dummyAppointments.filter((appointment) => {
    const now = new Date()
    const apptDate = new Date(appointment.date)

    if (filter === 'upcoming') return apptDate >= now
    if (filter === 'past') return apptDate < now
    return true
  })

  return (
    <div className="appointment-list">
      <div className="appointment-list-header">
        <h1>Mis Citas</h1>
        <Link to="/appointments/new">
          <Button variant="primary">Agendar Nueva Cita</Button>
        </Link>
      </div>

      <div className="filter-buttons">
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>
          Todas
        </button>
        <button onClick={() => setFilter('upcoming')} className={filter === 'upcoming' ? 'active' : ''}>
          Próximas
        </button>
        <button onClick={() => setFilter('past')} className={filter === 'past' ? 'active' : ''}>
          Historial
        </button>
      </div>

      <div className="appointments-container">
        {filteredAppointments.length === 0 ? (
          <p>No hay citas disponibles.</p>
        ) : (
          filteredAppointments.map((appointment) => (
            <Link to={`/appointments/${appointment.id}`} key={appointment.id} className="appointment-card">
              <h3>{appointment.serviceType.toUpperCase()}</h3>
              <p>Fecha: {new Date(appointment.date).toLocaleString()}</p>
              <p>Duración: {appointment.duration} min</p>
              <p>Precio: ${appointment.price}</p>
              <p>Estado: {appointment.status}</p>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}

export default AppointmentList
