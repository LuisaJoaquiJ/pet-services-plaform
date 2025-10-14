import { apiClient } from './client'
import type { ServiceFilters, ServiceProvider } from '../../types/service'

export const servicesAPI = {
  getProviders: async (filters?: ServiceFilters): Promise<ServiceProvider[]> => {
    const response = await apiClient.get('/services/providers', { params: filters })
    return response.data
  },

  getProvider: async (id: number): Promise<ServiceProvider> => {
    const response = await apiClient.get(`/services/providers/${id}`)
    return response.data
  },
}
