export interface ServiceProvider {
  id: number
  business_name: string
  description: string
  services_offered: string[]
  address: string
  latitude: number
  longitude: number
  phone: string
  email: string
  hourly_rate: number
  rating: number
  review_count: number
  is_available: boolean
}

export interface ServiceFilters {
  serviceType: string
  maxPrice: number
  minRating: number
  location?: string
}