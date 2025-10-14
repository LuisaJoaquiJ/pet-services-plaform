export interface User {
  id: number
  email: string
  full_name: string
  phone?: string
  address?: string
  created_at: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  full_name: string
  phone?: string
  address?: string
}
