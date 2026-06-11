import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import authService from '@/api/services/authService'
import useAuthStore from '@/store/authStore'

export default function useLogin() {
  const [chargement, setChargement] = useState(false)
  const [erreur,     setErreur]     = useState(null)

  const connecter  = useAuthStore((s) => s.connecter)
  const navigate   = useNavigate()
  const location   = useLocation()

  // Page d'origine avant redirection (si applicable)
  const provenanceInit = location.state?.from?.pathname
  const provenance = provenanceInit === '/dashboard' ? null : provenanceInit

  const login = async (donnees) => {
    setChargement(true)
    setErreur(null)

    try {
      const { data } = await authService.connexion({
        courriel:     donnees.courriel,
        mot_de_passe: donnees.motDePasse,
      })

      // Sauvegarder dans le store Zustand + localStorage
      connecter(
        data.utilisateur,
        data.jeton_acces,
        data.jeton_rafraichissement
      )

      // Redirection selon le rôle
      const role = data.utilisateur.role
      const defaut =
        role === 'admin'     ? '/admin'     :
        role === 'encadreur' ? '/encadreur' :
                               '/stagiaire'
      const destination = provenance || defaut

      navigate(destination, { replace: true })

    } catch (err) {
      const detail = err.response?.data?.detail
      const message =
        typeof detail === 'string'  ? detail :
        Array.isArray(detail)       ? detail.map((d) => d.msg).join(', ') :
        err.response?.data?.message || 'Identifiants incorrects. Veuillez réessayer.'
      setErreur(message)
    } finally {
      setChargement(false)
    }
  }

  return { login, chargement, erreur, setErreur }
}