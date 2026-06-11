import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import authService from '@/api/services/authService'

export default function useRegister() {
  const [chargement, setChargement] = useState(false)
  const [erreur,     setErreur]     = useState(null)

  const navigate = useNavigate()

  const register = async (donnees) => {
    setChargement(true)
    setErreur(null)

    try {
      await authService.inscription({
        nom:              donnees.nom,
        prenom:           donnees.prenom,
        courriel:         donnees.courriel,
        mot_de_passe:     donnees.motDePasse,
        confirmation_mdp: donnees.confirmationMdp,
        telephone:        donnees.telephone || null,
      })

      navigate('/connexion', {
        state: { message: 'Compte créé avec succès ! Connectez-vous maintenant.' },
      })

    } catch (err) {
      const detail = err.response?.data?.detail
      const message =
        typeof detail === 'string'  ? detail :
        Array.isArray(detail)       ? detail.map((d) => d.msg).join(', ') :
        err.response?.data?.message || "Une erreur est survenue lors de l'inscription."
      setErreur(message)
    } finally {
      setChargement(false)
    }
  }

  return { register, chargement, erreur, setErreur }
}