import { useState, useEffect } from 'react'
import type { Appointment, AppointmentFormData } from '../types/appointment'
import { appointmentsAPI } from '../services/api'

// 🔹 Definimos una interfaz para errores HTTP
interface APIError {
  response?: {
    data?: {
      detail?: string
    }
  }
  message?: string
}

export const useAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchAppointments = async () => {
    setLoading(true)
    setError(null)
    try {
      const appointmentsData = await appointmentsAPI.getAppointments()
      const transformedAppointments: Appointment[] = appointmentsData.map((appointment: Appointment) => ({
        ...appointment,
        appointment_date: appointment.appointment_date || appointment.date,
        duration: appointment.duration ?? 60,
        total_price: appointment.total_price ?? 0,
        service_type: appointment.service_type || 'grooming',
        created_at: appointment.created_at || appointment.date,
      }))
      setAppointments(transformedAppointments)
    } catch (err) {
      const e = err as APIError
      setError(e.response?.data?.detail || 'Error al cargar las citas')
      console.error('Error fetching appointments:', e)
    } finally {
      setLoading(false)
    }
  }

  const createAppointment = async (appointmentData: AppointmentFormData): Promise<Appointment> => {
    setError(null)
    try {
      const newAppointment = await appointmentsAPI.createAppointment(appointmentData)
      const transformedAppointment: Appointment = {
        ...newAppointment,
        appointment_date: newAppointment.appointment_date || newAppointment.date,
        duration: newAppointment.duration ?? 60,
        total_price: newAppointment.total_price ?? 0,
        service_type: newAppointment.service_type || 'grooming',
        created_at: newAppointment.created_at || newAppointment.date,
      }
      setAppointments(prev => [...prev, transformedAppointment])
      return transformedAppointment
    } catch (err) {
      const e = err as APIError
      const errorMsg = e.response?.data?.detail || 'Error al crear la cita'
      setError(errorMsg)
      throw new Error(errorMsg)
    }
  }

  const cancelAppointment = async (id: number): Promise<Appointment> => {
    setError(null)
    try {
      const updatedAppointment = await appointmentsAPI.cancelAppointment(id)
      const transformedAppointment: Appointment = {
        ...updatedAppointment,
        appointment_date: updatedAppointment.appointment_date || updatedAppointment.date,
        duration: updatedAppointment.duration ?? 60,
        total_price: updatedAppointment.total_price ?? 0,
        service_type: updatedAppointment.service_type || 'grooming',
        created_at: updatedAppointment.created_at || updatedAppointment.date,
      }
      setAppointments(prev => prev.map(apt => (apt.id === id ? transformedAppointment : apt)))
      return transformedAppointment
    } catch (err) {
      const e = err as APIError
      const errorMsg = e.response?.data?.detail || 'Error al cancelar la cita'
      setError(errorMsg)
      throw new Error(errorMsg)
    }
  }

  const confirmAppointment = async (id: number): Promise<Appointment> => {
    setError(null)
    try {
      const updatedAppointment = await appointmentsAPI.confirmAppointment(id)
      const transformedAppointment: Appointment = {
        ...updatedAppointment,
        appointment_date: updatedAppointment.appointment_date || updatedAppointment.date,
        duration: updatedAppointment.duration ?? 60,
        total_price: updatedAppointment.total_price ?? 0,
        service_type: updatedAppointment.service_type || 'grooming',
        created_at: updatedAppointment.created_at || updatedAppointment.date,
      }
      setAppointments(prev => prev.map(apt => (apt.id === id ? transformedAppointment : apt)))
      return transformedAppointment
    } catch (err) {
      const e = err as APIError
      const errorMsg = e.response?.data?.detail || 'Error al confirmar la cita'
      setError(errorMsg)
      throw new Error(errorMsg)
    }
  }

  useEffect(() => {
    fetchAppointments()
  }, [])

  return {
    appointments,
    loading,
    error,
    createAppointment,
    cancelAppointment,
    confirmAppointment,
    refetch: fetchAppointments,
  }
}
