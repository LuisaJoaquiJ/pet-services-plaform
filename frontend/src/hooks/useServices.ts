import { useState, useEffect } from 'react'
import type { ServiceProvider, ServiceFilters } from '../types/service'
import { servicesAPI } from '../services/api/servicesAPI'
import axios from 'axios' // 👈 para manejar errores de Axios correctamente

export const useServices = (filters?: ServiceFilters) => {
  const [providers, setProviders] = useState<ServiceProvider[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchProviders = async (searchFilters?: ServiceFilters) => {
    setLoading(true)
    setError(null)
    try {
      const providersData = await servicesAPI.getProviders(searchFilters || filters)
      setProviders(providersData)
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.detail || 'Error al cargar los proveedores')
      } else {
        setError('Error desconocido al cargar los proveedores')
      }
      console.error('Error fetching providers:', err)
    } finally {
      setLoading(false)
    }
  }

  const getProvider = async (id: number): Promise<ServiceProvider> => {
    try {
      const provider = await servicesAPI.getProvider(id)
      return provider
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const errorMsg = err.response?.data?.detail || 'Error al cargar el proveedor'
        throw new Error(errorMsg)
      }
      throw new Error('Error desconocido al cargar el proveedor')
    }
  }

  useEffect(() => {
    fetchProviders()
  }, [])

  return {
    providers,
    loading,
    error,
    fetchProviders,
    getProvider,
    refetch: fetchProviders,
  }
}
