import { useState, useEffect } from 'react'
import { User, Lock, Save } from 'lucide-react'
import {
  useMonProfil,
  useModifierProfil,
  useChangerMotDePasse,
} from '../hooks/useStagiaire'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import Button from '@/components/common/Button'

const inputCls =
  'w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white ' +
  'focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary ' +
  'placeholder-gray-400 transition-colors'

export default function ProfilPage() {
  const { data: profil, isLoading } = useMonProfil()
  const modifierMutation            = useModifierProfil()
  const changerMdpMutation          = useChangerMotDePasse()

  const [formProfil, setFormProfil] = useState({
    nom: '', prenom: '', telephone: '',
  })
  const [formMdp, setFormMdp] = useState({
    ancien_mot_de_passe: '', nouveau_mot_de_passe: '', confirmation: '',
  })
  const [erreurMdp, setErreurMdp] = useState('')

  useEffect(() => {
    if (profil) {
      setFormProfil({
        nom:       profil.nom       ?? '',
        prenom:    profil.prenom    ?? '',
        telephone: profil.telephone ?? '',
      })
    }
  }, [profil])

  const handleSauvegarder = (e) => {
    e.preventDefault()
    modifierMutation.mutate(formProfil)
  }

  const handleChangerMdp = (e) => {
    e.preventDefault()
    setErreurMdp('')
    if (formMdp.nouveau_mot_de_passe !== formMdp.confirmation) {
      setErreurMdp('Les mots de passe ne correspondent pas.')
      return
    }
    if (formMdp.nouveau_mot_de_passe.length < 8) {
      setErreurMdp('Le nouveau mot de passe doit contenir au moins 8 caractères.')
      return
    }
    changerMdpMutation.mutate(
      {
        ancien_mot_de_passe:  formMdp.ancien_mot_de_passe,
        nouveau_mot_de_passe: formMdp.nouveau_mot_de_passe,
        confirmation_mdp:     formMdp.confirmation,
      },
      {
        onSuccess: () =>
          setFormMdp({ ancien_mot_de_passe: '', nouveau_mot_de_passe: '', confirmation: '' }),
      }
    )
  }

  if (isLoading) return <LoadingSpinner />

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Mon profil</h1>
        <p className="text-gray-400 text-sm mt-1">Gérez vos informations personnelles</p>
      </div>

      {/* Avatar + identité */}
      <div className="bg-white rounded-xl border border-border p-5 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-primary text-xl font-bold flex-shrink-0">
          {profil?.prenom?.[0]?.toUpperCase() ?? '?'}{profil?.nom?.[0]?.toUpperCase() ?? ''}
        </div>
        <div>
          <p className="font-semibold text-gray-900">
            {profil?.prenom} {profil?.nom}
          </p>
          <p className="text-sm text-gray-500">{profil?.courriel}</p>
          <p className="text-xs text-primary mt-1 capitalize">{profil?.role}</p>
        </div>
      </div>

      {/* Formulaire infos */}
      <form onSubmit={handleSauvegarder} className="bg-white rounded-xl border border-border p-5 space-y-4">
        <h2 className="font-medium text-gray-900 flex items-center gap-2">
          <User size={18} className="text-primary" />
          Informations personnelles
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
            <input
              type="text"
              value={formProfil.nom}
              onChange={(e) => setFormProfil({ ...formProfil, nom: e.target.value })}
              className={inputCls}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
            <input
              type="text"
              value={formProfil.prenom}
              onChange={(e) => setFormProfil({ ...formProfil, prenom: e.target.value })}
              className={inputCls}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Adresse email
          </label>
          <input
            type="email"
            value={profil?.courriel ?? ''}
            disabled
            className={`${inputCls} bg-gray-50 cursor-not-allowed`}
          />
          <p className="text-xs text-gray-400 mt-1">L'email ne peut pas être modifié</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Téléphone <span className="text-gray-400 font-normal">(optionnel)</span>
          </label>
          <input
            type="tel"
            value={formProfil.telephone}
            onChange={(e) => setFormProfil({ ...formProfil, telephone: e.target.value })}
            placeholder="+237 6XX XXX XXX"
            className={inputCls}
          />
        </div>

        <div className="flex justify-end pt-2">
          <Button type="submit" loading={modifierMutation.isPending}>
            <Save size={16} className="mr-2" />
            Sauvegarder
          </Button>
        </div>
      </form>

      {/* Formulaire mot de passe */}
      <form onSubmit={handleChangerMdp} className="bg-white rounded-xl border border-border p-5 space-y-4">
        <h2 className="font-medium text-gray-900 flex items-center gap-2">
          <Lock size={18} className="text-primary" />
          Changer le mot de passe
        </h2>

        {erreurMdp && (
          <div className="p-3 bg-danger-50 border border-danger-100 rounded-lg text-sm text-danger">
            {erreurMdp}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Mot de passe actuel
          </label>
          <input
            type="password"
            value={formMdp.ancien_mot_de_passe}
            onChange={(e) => setFormMdp({ ...formMdp, ancien_mot_de_passe: e.target.value })}
            className={inputCls}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nouveau mot de passe
          </label>
          <input
            type="password"
            value={formMdp.nouveau_mot_de_passe}
            onChange={(e) => setFormMdp({ ...formMdp, nouveau_mot_de_passe: e.target.value })}
            placeholder="Min. 8 caractères"
            className={inputCls}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirmer le nouveau mot de passe
          </label>
          <input
            type="password"
            value={formMdp.confirmation}
            onChange={(e) => {
              setErreurMdp('')
              setFormMdp({ ...formMdp, confirmation: e.target.value })
            }}
            className={`${inputCls} ${
              formMdp.confirmation && formMdp.confirmation !== formMdp.nouveau_mot_de_passe
                ? 'border-danger-300 focus:ring-danger-200'
                : ''
            }`}
            required
          />
          {formMdp.confirmation && formMdp.confirmation !== formMdp.nouveau_mot_de_passe && (
            <p className="text-xs text-danger mt-1">Les mots de passe ne correspondent pas</p>
          )}
        </div>

        <div className="flex justify-end pt-2">
          <Button type="submit" loading={changerMdpMutation.isPending}>
            <Lock size={16} className="mr-2" />
            Modifier le mot de passe
          </Button>
        </div>
      </form>
    </div>
  )
}
