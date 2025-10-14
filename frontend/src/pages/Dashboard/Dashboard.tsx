import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { usePets } from '../../hooks/usePets'
import { Button } from '../../components/ui'
import './Dashboard.css'

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth()
  const { pets, loading } = usePets()

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Bienvenido, {user?.full_name}!</h1>
        <Button variant="secondary" onClick={logout}>
          Cerrar Sesión
        </Button>
      </header>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Mis Mascotas</h2>
          {loading ? (
            <p>Cargando mascotas...</p>
          ) : (
            <>
              <p>Tienes {pets.length} mascota(s) registrada(s)</p>
              <Link to="/pets">
                <Button variant="primary">
                  Gestionar Mascotas
                </Button>
              </Link>
            </>
          )}
        </div>

        <div className="dashboard-card">
          <h2>Servicios</h2>
          <p>Encuentra servicios para tus mascotas</p>
          <Link to="/services">
            <Button variant="primary">
              Buscar Servicios
            </Button>
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>Citas</h2>
          <p>Gestiona tus citas programadas</p>
          <Link to="/appointments">
            <Button variant="primary">
              Ver Citas
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard