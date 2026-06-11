import { Navigate } from 'react-router-dom'
import useAuthStore from '@/store/authStore'

export default function RoleRoute({ roles, children }) {
  const role = useAuthStore((s) => s.utilisateur?.role)

  if (!roles.includes(role)) {
    // Rediriger vers le bon espace selon le rôle réel
    if (role === 'admin')      return <Navigate to="/admin"     replace />
    if (role === 'encadreur')  return <Navigate to="/encadreur" replace />
    if (role === 'stagiaire')  return <Navigate to="/stagiaire" replace />
    return <Navigate to="/connexion" replace />
  }

  return children
}