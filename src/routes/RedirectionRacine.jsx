import { Navigate } from 'react-router-dom'
import useAuthStore from '@/store/authStore'

export default function RedirectionRacine() {
  const role = useAuthStore((s) => s.utilisateur?.role)

  if (role === 'admin')     return <Navigate to="/admin"     replace />
  if (role === 'encadreur') return <Navigate to="/encadreur" replace />
  if (role === 'stagiaire') return <Navigate to="/stagiaire" replace />

  return <Navigate to="/connexion" replace />
}