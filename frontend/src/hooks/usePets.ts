import { useState, useEffect } from 'react'
import type { Pet, PetFormData } from "../types/pet";
import { petsAPI } from '../services/api/pets'

interface ApiError {
  response?: {
    data?: {
      detail?: string
    }
  }
  message?: string
}

export const usePets = () => {
  const [pets, setPets] = useState<Pet[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchPets = async () => {
    setLoading(true)
    setError(null)
    try {
      const petsData = await petsAPI.getPets()
      setPets(petsData)
    } catch (err) {
      const error = err as ApiError
      setError(error.response?.data?.detail || error.message || 'Error al cargar las mascotas')
      console.error('Error fetching pets:', err)
    } finally {
      setLoading(false)
    }
  }

  const createPet = async (petData: PetFormData): Promise<Pet> => {
    setError(null)
    try {
      const newPet = await petsAPI.createPet(petData)
      setPets(prev => [...prev, newPet])
      return newPet
    } catch (err) {
      const error = err as ApiError
      const errorMsg = error.response?.data?.detail || error.message || 'Error al crear la mascota'
      setError(errorMsg)
      throw new Error(errorMsg)
    }
  }

  const updatePet = async (id: number, petData: PetFormData): Promise<Pet> => {
    setError(null)
    try {
      const updatedPet = await petsAPI.updatePet(id, petData)
      setPets(prev => prev.map(pet => (pet.id === id ? updatedPet : pet)))
      return updatedPet
    } catch (err) {
      const error = err as ApiError
      const errorMsg = error.response?.data?.detail || error.message || 'Error al actualizar la mascota'
      setError(errorMsg)
      throw new Error(errorMsg)
    }
  }

  const deletePet = async (id: number): Promise<void> => {
    setError(null)
    try {
      await petsAPI.deletePet(id)
      setPets(prev => prev.filter(pet => pet.id !== id))
    } catch (err) {
      const error = err as ApiError
      const errorMsg = error.response?.data?.detail || error.message || 'Error al eliminar la mascota'
      setError(errorMsg)
      throw new Error(errorMsg)
    }
  }

  useEffect(() => {
    fetchPets()
  }, [])

  return {
    pets,
    loading,
    error,
    createPet,
    updatePet,
    deletePet,
    refetch: fetchPets
  }
}
