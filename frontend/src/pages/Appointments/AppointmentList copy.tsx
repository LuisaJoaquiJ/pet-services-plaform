// import React, { useState} from 'react'
// import { Link } from 'react-router-dom'
// import type { Appointment } from '../../types/appointment'
// import { useAppointments } from '../../hooks/useAppointments'
// import Button from '../../components/ui/Button'
// import LoadingSpinner from '../../components/ui/LoadingSpinner/LoadingSpinner'
// import { formatDate, formatCurrency } from '../../utils/helpers'
// import { APPOINTMENT_STATUS } from '../../utils/constants'
// import './AppointmentList.css'

// const serviceTypeNames: { [key: string]: string } = {
//   grooming: 'Peluquería',
//   veterinary: 'Veterinaria',
//   walking: 'Paseo',
//   sitting: 'Cuidado en Casa'
// }

// const statusConfig: { [key: string]: { label: string; class: string } } = {
//   [APPOINTMENT_STATUS.PENDING]: { label: 'Pendiente', class: 'status-pending' },
//   [APPOINTMENT_STATUS.CONFIRMED]: { label: 'Confirmada', class: 'status-confirmed' },
//   [APPOINTMENT_STATUS.COMPLETED]: { label: 'Completada', class: 'status-completed' },
//   [APPOINTMENT_STATUS.CANCELLED]: { label: 'Cancelada', class: 'status-cancelled' }
// }

// const AppointmentList: React.FC = () => {
//   const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all')
//   const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null)
  
//   const { 
//     appointments, 
//     loading, 
//     error, 
//     cancelAppointment, 
//     confirmAppointment,
//     refetch 
//   } = useAppointments()

//   const filteredAppointments = appointments.filter(appointment => {
//     const now = new Date()
//     const appointmentDate = new Date(appointment.appointment_date)

//     switch (filter) {
//       case 'upcoming':
//         return appointmentDate >= now && appointment.status !== APPOINTMENT_STATUS.CANCELLED
//       case 'past':
//         return appointmentDate < now || appointment.status === APPOINTMENT_STATUS.COMPLETED
//       default:
//         return true
//     }
//   })

//   const handleCancelAppointment = async (appointmentId: number) => {
//     if (!window.confirm('¿Estás seguro de que quieres cancelar esta cita?')) {
//       return
//     }

//     try {
//       await cancelAppointment(appointmentId)
//       alert('Cita cancelada exitosamente')
//       alert('Error al cancelar la cita')
//     }
//   }

//   const handleConfirmAppointment = async (appointmentId: number) => {
//     try {
//       await confirmAppointment(appointmentId)
//       alert('Cita confirmada exitosamente')
//     } catch (error) {
//       alert('Error al confirmar la cita')
//     }
//   }

//   const getStatusInfo = (status: string) => {
//     return statusConfig[status] || { label: status, class: 'status-unknown' }
//   }

//   if (loading && appointments.length === 0) {
//     return (
//       <div className="appointment-list-loading">
//         <LoadingSpinner size="large" />
//         <p>Cargando tus citas...</p>
//       </div>
//     )
//   }

//   return (
//     <div className="appointment-list">
//       <div className="appointment-list-header">
//         <div className="header-content">
//           <h1>Mis Citas</h1>
//           <p>Gestiona todas tus citas programadas</p>
//         </div>
//         <Link to="/services">
//           <Button variant="primary">
//             Agendar Nueva Cita
//           </Button>
//         </Link>
//       </div>

//       {error && (
//         <div className="error-banner">
//           {error}
//           <Button variant="secondary" size="small" onClick={() => refetch()}>
//             Reintentar
//           </Button>
//         </div>
//       )}

//       {/* Filtros */}
//       <div className="appointment-filters">
//         <div className="filter-buttons">
//           <button
//             type="button"
//             className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
//             onClick={() => setFilter('all')}
//           >
//             Todas las Citas
//           </button>
//           <button
//             type="button"
//             className={`filter-btn ${filter === 'upcoming' ? 'active' : ''}`}
//             onClick={() => setFilter('upcoming')}
//           >
//             Próximas
//           </button>
//           <button
//             type="button"
//             className={`filter-btn ${filter === 'past' ? 'active' : ''}`}
//             onClick={() => setFilter('past')}
//           >
//             Historial
//           </button>
//         </div>
//         <div className="appointments-count">
//           {filteredAppointments.length} citas {filter !== 'all' && `(${filter})`}
//         </div>
//       </div>

//       {/* Lista de Citas */}
//       <div className="appointments-container">
//         {filteredAppointments.length === 0 ? (
//           <div className="no-appointments">
//             <div className="no-appointments-icon">📅</div>
//             <h3>No hay citas {filter !== 'all' && filter}</h3>
//             <p>
//               {filter === 'upcoming' 
//                 ? 'No tienes citas programadas para el futuro.' 
//                 : filter === 'past'
//                 ? 'No hay citas en tu historial.'
//                 : 'No tienes citas programadas.'
//               }
//             </p>
//             {filter !== 'past' && (
//               <Link to="/services">
//                 <Button variant="primary">
//                   Agendar Mi Primera Cita
//                 </Button>
//               </Link>
//             )}
//           </div>
//         ) : (
//           <div className="appointments-grid">
//             {filteredAppointments.map(appointment => (
//               <div
//                 key={appointment.id}
//                 className={`appointment-card ${getStatusInfo(appointment.status).class} ${
//                   selectedAppointment?.id === appointment.id ? 'selected' : ''
//                 }`}
//                 onClick={() => setSelectedAppointment(appointment)}
//                 onKeyPress={(e) => {
//                   if (e.key === 'Enter' || e.key === ' ') {
//                     setSelectedAppointment(appointment)
//                   }
//                 }}
//                 tabIndex={0}
//                 role="button"
//                 aria-label={`Seleccionar cita de ${serviceTypeNames[appointment.service_type] || appointment.service_type}`}
//               >
//                 <div className="appointment-header">
//                   <h3>{serviceTypeNames[appointment.service_type] || appointment.service_type}</h3>
//                   <span className={`status-badge ${getStatusInfo(appointment.status).class}`}>
//                     {getStatusInfo(appointment.status).label}
//                   </span>
//                 </div>

//                 <div className="appointment-details">
//                   <div className="detail-row">
//                     <span className="detail-label">Fecha y Hora:</span>
//                     <span className="detail-value">
//                       {formatDate(appointment.appointment_date)}
//                     </span>
//                   </div>

//                   <div className="detail-row">
//                     <span className="detail-label">Duración:</span>
//                     <span className="detail-value">
//                       {appointment.duration} minutos
//                     </span>
//                   </div>

//                   <div className="detail-row">
//                     <span className="detail-label">Precio:</span>
//                     <span className="detail-value price">
//                       {formatCurrency(appointment.total_price)}
//                     </span>
//                   </div>

//                   {appointment.special_instructions && (
//                     <div className="detail-row instructions">
//                       <span className="detail-label">Instrucciones:</span>
//                       <span className="detail-value">
//                         {appointment.special_instructions}
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 <div className="appointment-actions">
//                   {appointment.status === APPOINTMENT_STATUS.PENDING && (
//                     <>
//                       <Button
//                         variant="primary"
//                         size="small"
//                         onClick={(e: React.MouseEvent) => {
//                           e.stopPropagation()
//                           handleConfirmAppointment(appointment.id)
//                         }}
//                       >
//                         Confirmar
//                       </Button>
//                       <Button
//                         variant="danger"
//                         size="small"
//                         onClick={(e: React.MouseEvent) => {
//                           e.stopPropagation()
//                           handleCancelAppointment(appointment.id)
//                         }}
//                       >
//                         Cancelar
//                       </Button>
//                     </>
//                   )}

//                   {appointment.status === APPOINTMENT_STATUS.CONFIRMED && (
//                     <Button
//                       variant="danger"
//                       size="small"
//                       onClick={(e) => {
//                         e.stopPropagation()
//                         handleCancelAppointment(appointment.id)
//                       }}
//                     >
//                       Cancelar Cita
//                     </Button>
//                   )}

//                   {(appointment.status === APPOINTMENT_STATUS.COMPLETED || 
//                     appointment.status === APPOINTMENT_STATUS.CANCELLED) && (
//                     <Button
//                       variant="secondary"
//                       size="small"
//                       onClick={(e: React.MouseEvent) => {
//                         e.stopPropagation()
//                         // Ver detalles o re-agendar
//                       }}
//                     >
//                       {appointment.status === APPOINTMENT_STATUS.COMPLETED 
//                         ? 'Ver Detalles' 
//                         : 'Re-agendar'
//                       }
//                     </Button>
//                   )}
//                 </div>

//                 <div className="appointment-footer">
//                   <span className="created-date">
//                     Creada: {formatDate(appointment.created_at)}
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default AppointmentList