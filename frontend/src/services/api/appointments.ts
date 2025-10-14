import { apiClient } from './client'
import type { Appointment, AppointmentFormData } from '../../types/appointment'

export const appointmentsAPI = {
  getAppointments: async (): Promise<Appointment[]> => {
    const response = await apiClient.get('/appointments')
    return response.data
  },

  getAppointmentById: async (id: number): Promise<Appointment> => {
    const response = await apiClient.get(`/appointments/${id}`)
    return response.data
  },

  createAppointment: async (appointmentData: AppointmentFormData): Promise<Appointment> => {
    const response = await apiClient.post('/appointments', appointmentData)
    return response.data
  },

  updateAppointment: async (id: number, appointmentData: Partial<AppointmentFormData>): Promise<Appointment> => {
    const response = await apiClient.put(`/appointments/${id}`, appointmentData)
    return response.data
  },

  deleteAppointment: async (id: number): Promise<void> => {
    await apiClient.delete(`/appointments/${id}`)
  },

  confirmAppointment: async (id: number): Promise<Appointment> => {
    const response = await apiClient.patch(`/appointments/${id}/confirm`)
    return response.data
  },

  cancelAppointment: async (id: number): Promise<Appointment> => {
    const response = await apiClient.patch(`/appointments/${id}/cancel`)
    return response.data
  }
}