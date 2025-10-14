import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import './AppointmentForm.css'

const AppointmentForm: React.FC = () => {
  const navigate = useNavigate()
  const { id } = useParams()

  const [formData, setFormData] = useState({
    petName: '',
    serviceType: 'grooming',
    date: '',
    duration: 30,
    price: 0,
    instructions: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Formulario enviado:', formData)

    // Aquí iría tu POST o PUT a la API
    alert(`Cita ${id ? 'editada' : 'creada'} exitosamente.`)
    navigate('/appointments')
  }

  return (
    <div className="appointment-form">
      <h1>{id ? 'Editar Cita' : 'Agendar Nueva Cita'}</h1>
      <form onSubmit={handleSubmit}>

        <label>
          Nombre de la Mascota:
          <input type="text" name="petName" value={formData.petName} onChange={handleChange} required />
        </label>

        <label>
          Tipo de Servicio:
          <select name="serviceType" value={formData.serviceType} onChange={handleChange}>
            <option value="grooming">Peluquería</option>
            <option value="veterinary">Veterinaria</option>
            <option value="walking">Paseo</option>
            <option value="sitting">Cuidado en Casa</option>
          </select>
        </label>

        <label>
          Fecha y Hora:
          <input type="datetime-local" name="date" value={formData.date} onChange={handleChange} required />
        </label>

        <label>
          Duración (minutos):
          <input type="number" name="duration" value={formData.duration} onChange={handleChange} />
        </label>

        <label>
          Precio Estimado:
          <input type="number" name="price" value={formData.price} onChange={handleChange} />
        </label>

        <label>
          Instrucciones Especiales:
          <textarea name="instructions" value={formData.instructions} onChange={handleChange}></textarea>
        </label>

        <div className="form-actions">
          <Button type="submit" variant="primary">{id ? 'Guardar Cambios' : 'Agendar Cita'}</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/appointments')}>Cancelar</Button>
        </div>
      </form>
    </div>
  )
}

export default AppointmentForm
