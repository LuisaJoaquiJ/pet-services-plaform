export interface Pet {
  id: number
  name: string
  species: 'dog' | 'cat'
  breed: string
  age: number
  weight: number
  allergies?: string
  medical_history?: string
  special_instructions?: string
  owner_id: number
  created_at: string
}

export interface PetFormData {
  name: string
  species: 'dog' | 'cat'
  breed: string
  age: number
  weight: number
  allergies?: string
  medical_history?: string
  special_instructions?: string
}