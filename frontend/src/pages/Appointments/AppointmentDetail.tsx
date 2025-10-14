import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import './AppointmentDetail.css'

const AppointmentDetail: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  // Simulación de detalles (esto será reemplazado por API)
  const appointment = {
    id,
    serviceType: 'grooming',
    date: '2025-10-20T14:00:00',
    duration: 60,
    price: 25,
    status: 'confirmed',
    instructions: 'Por favor cortar solo las uñas.',
    petName: 'Firulais',
    createdAt: '2025-10-01T10:00:00'
  }

  return (
    <div className="appointment-detail">
      <h1>Detalle de la Cita</h1>

      <div className="detail-card">
        <p><strong>Mascota:</strong> {appointment.petName}</p>
        <p><strong>Servicio:</strong> {appointment.serviceType}</p>
        <p><strong>Fecha:</strong> {new Date(appointment.date).toLocaleString()}</p>
        <p><strong>Duración:</strong> {appointment.duration} minutos</p>
        <p><strong>Precio:</strong> ${appointment.price}</p>
        <p><strong>Estado:</strong> {appointment.status}</p>
        <p><strong>Instrucciones:</strong> {appointment.instructions}</p>
        <p><strong>Creado el:</strong> {new Date(appointment.createdAt).toLocaleString()}</p>
      </div>

      <div className="actions">
        <Button variant="secondary" onClick={() => navigate('/appointments')}>
          Volver
        </Button>
        <Button variant="primary" onClick={() => navigate(`/appointments/${id}/edit`)}>
          Editar
        </Button>
      </div>
    </div>
  )
}

export default AppointmentDetail
