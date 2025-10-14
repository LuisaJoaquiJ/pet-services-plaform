import React, { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { ServiceProvider, ServiceFilters } from '../../types/service'
import { useServices } from '../../hooks/useServices'
import { Button, LoadingSpinner } from '../../components/ui'
import { SERVICE_TYPES } from '../../utils/constants'
import { formatCurrency } from '../../utils/helpers'

import 'leaflet/dist/leaflet.css'
import './ServiceSearch.css'

const ServiceSearch: React.FC = () => {
  const [selectedProvider, setSelectedProvider] = useState<ServiceProvider | null>(null)
  const [mapCenter] = useState<[number, number]>([40.7128, -74.0060])

  const { register, watch } = useForm<ServiceFilters>({
    defaultValues: {
      serviceType: '',
      maxPrice: 100,
      minRating: 0
    }
  })

  const filters = watch()
  const { providers, loading, error, fetchProviders } = useServices()

  // Recargar proveedores cuando cambien los filtros
  useEffect(() => {
    fetchProviders(filters)
  }, [filters])

  const handleBookAppointment = (provider: ServiceProvider) => {
    setSelectedProvider(provider)
  }

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

    return (
      <div className="rating-stars">
        {'★'.repeat(fullStars)}
        {hasHalfStar && '½'}
        {'☆'.repeat(emptyStars)}
        <span className="rating-text">({rating.toFixed(1)})</span>
      </div>
    )
  }

  if (loading && providers.length === 0) {
    return (
      <div className="service-search-loading">
        <LoadingSpinner size="large" />
        <p>Cargando servicios disponibles...</p>
      </div>
    )
  }

  return (
    <div className="service-search">
      <div className="service-search-header">
        <h1>Encuentra Servicios para tu Mascota</h1>
        <p>Descubre los mejores proveedores cerca de ti</p>
      </div>

      {error && (
        <div className="error-banner">
          {error}
          <Button variant="secondary" size="small" onClick={() => fetchProviders()}>
            Reintentar
          </Button>
        </div>
      )}

      <div className="service-search-content">
        {/* Panel de Filtros */}
        <div className="filters-panel">
          <h3>Filtros de Búsqueda</h3>
          
          <div className="filter-group">
            <label htmlFor="serviceType">Tipo de Servicio</label>
            <select 
              id="serviceType"
              {...register('serviceType')}
            >
              <option value="">Todos los servicios</option>
              <option value={SERVICE_TYPES.GROOMING}>Peluquería y Baño</option>
              <option value={SERVICE_TYPES.VETERINARY}>Veterinaria</option>
              <option value={SERVICE_TYPES.WALKING}>Paseadores</option>
              <option value={SERVICE_TYPES.SITTING}>Cuidado en Casa</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="maxPrice">
              Precio máximo: {formatCurrency(filters.maxPrice)}
            </label>
            <input 
              id="maxPrice"
              type="range" 
              min="10" 
              max="200" 
              step="5"
              {...register('maxPrice', { valueAsNumber: true })}
            />
            <div className="price-range-labels">
              <span>{formatCurrency(10)}</span>
              <span>{formatCurrency(200)}</span>
            </div>
          </div>

          <div className="filter-group">
            <label htmlFor="minRating">Rating mínimo</label>
            <select 
              id="minRating"
              {...register('minRating', { valueAsNumber: true })}
            >
              <option value={0}>Cualquier rating</option>
              <option value={3}>3+ estrellas</option>
              <option value={4}>4+ estrellas</option>
              <option value={4.5}>4.5+ estrellas</option>
            </select>
          </div>

          <div className="results-count">
            {providers.length} proveedores encontrados
          </div>
        </div>

        {/* Contenido Principal */}
        <div className="search-results">
          {/* Mapa */}
          <div className="map-section">
            <MapContainer 
              center={mapCenter} 
              zoom={13} 
              style={{ height: '400px', width: '100%' }}
              className="service-map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {providers.map(provider => (
                <Marker 
                  key={provider.id} 
                  position={[provider.latitude, provider.longitude]}
                  eventHandlers={{
                    click: () => {
                      setSelectedProvider(provider)
                    }
                  }}
                >
                  <Popup>
                    <div className="map-popup">
                      <h4>{provider.business_name}</h4>
                      <p>{renderStars(provider.rating)}</p>
                      <p>{formatCurrency(provider.hourly_rate)}/hora</p>
                      <Link to={`/booking/${provider.id}`}>
                        <Button size="small">
                          Agendar
                        </Button>
                      </Link>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Lista de Proveedores */}
          <div className="providers-list">
            {providers.length === 0 ? (
              <div className="no-results">
                <h3>No se encontraron proveedores</h3>
                <p>Intenta ajustar los filtros de búsqueda</p>
              </div>
            ) : (
              providers.map(provider => (
                <div 
                  key={provider.id} 
                  className={`provider-card ${selectedProvider?.id === provider.id ? 'selected' : ''}`}
                  onClick={() => setSelectedProvider(provider)}
                >
                  <div className="provider-header">
                    <h3>{provider.business_name}</h3>
                    {renderStars(provider.rating)}
                  </div>
                  
                  <p className="provider-description">{provider.description}</p>
                  
                  <div className="provider-details">
                    <div className="detail-item">
                      <span className="detail-label">Servicios:</span>
                      <span className="detail-value">
                        {provider.services_offered.map(service => {
                          const serviceNames: { [key: string]: string } = {
                            [SERVICE_TYPES.GROOMING]: 'Peluquería',
                            [SERVICE_TYPES.VETERINARY]: 'Veterinaria',
                            [SERVICE_TYPES.WALKING]: 'Paseos',
                            [SERVICE_TYPES.SITTING]: 'Cuidado'
                          }
                          return serviceNames[service] || service
                        }).join(', ')}
                      </span>
                    </div>
                    
                    <div className="detail-item">
                      <span className="detail-label">Precio:</span>
                      <span className="detail-value price">
                        {formatCurrency(provider.hourly_rate)}/hora
                      </span>
                    </div>
                    
                    <div className="detail-item">
                      <span className="detail-label">Dirección:</span>
                      <span className="detail-value">{provider.address}</span>
                    </div>
                    
                    <div className="detail-item">
                      <span className="detail-label">Reseñas:</span>
                      <span className="detail-value">{provider.review_count} reviews</span>
                    </div>
                  </div>

                  <div className="provider-actions">
                    <Link to={`/booking/${provider.id}`}>
                      <Button variant="primary">
                        Agendar Cita
                      </Button>
                    </Link>
                    <Link to={`/services/${provider.id}`}>
                      <Button variant="secondary">
                        Ver Detalles
                      </Button>
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceSearch