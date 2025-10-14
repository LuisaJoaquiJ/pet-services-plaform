export interface Appointment {
  id: number
  user_id: number
  pet_id: number
  service_id: number
  date: string
  appointment_date: string // Used in the component
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  duration: number
  total_price: number
  service_type: string
  special_instructions?: string
  created_at: string
}

export interface AppointmentFormData {
  pet_id: number
  service_id: number
  date: string
}