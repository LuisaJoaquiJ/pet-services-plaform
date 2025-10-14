import { apiClient } from './client'
import type { Pet, PetFormData } from '../../types/pet'



export const petsAPI = {
  getPets: async (): Promise<Pet[]> => {
    const response = await apiClient.get('/pets')
    return response.data
  },

  getPet: async (id: number): Promise<Pet> => {
    const response = await apiClient.get(`/pets/${id}`)
    return response.data
  },

  createPet: async (petData: PetFormData): Promise<Pet> => {
    const response = await apiClient.post('/pets', petData)
    return response.data
  },

  updatePet: async (id: number, petData: PetFormData): Promise<Pet> => {
    const response = await apiClient.put(`/pets/${id}`, petData)
    return response.data
  },

  deletePet: async (id: number): Promise<void> => {
    await apiClient.delete(`/pets/${id}`)
  },
}