export const SERVICE_TYPES = {
  GROOMING: 'grooming',
  VETERINARY: 'veterinary',
  WALKING: 'walking',
  SITTING: 'sitting',
} as const

export const PET_SPECIES = {
  DOG: 'dog',
  CAT: 'cat',
} as const

export const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const