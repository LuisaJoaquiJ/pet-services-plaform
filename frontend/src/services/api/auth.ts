import { apiClient } from './client'
import type { LoginCredentials, RegisterData, User } from '../../types/user'



export const authAPI = {
  login: async (credentials: LoginCredentials) => {
    const response = await apiClient.post('/auth/login', credentials)
    return response.data
  },

  register: async (userData: RegisterData) => {
    const response = await apiClient.post('/auth/register', userData)
    return response.data
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get('/users/me')
    return response.data
  },

  logout: async () => {
    // Limpiar token localmente
    localStorage.removeItem('token')
  },
}
