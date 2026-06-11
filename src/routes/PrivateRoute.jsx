import { Navigate, useLocation } from 'react-router-dom'
import useAuthStore from '@/store/authStore'

export default function PrivateRoute({ children }) {
  const estConnecte = useAuthStore((s) => s.estConnecte)
  const location    = useLocation()

  if (!estConnecte) {
    // Mémoriser la page demandée pour rediriger après connexion
    return <Navigate to="/connexion" state={{ from: location }} replace />
  }

  return children
}