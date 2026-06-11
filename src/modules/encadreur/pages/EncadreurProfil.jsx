import { useState, useEffect } from 'react'
import {
  useMonProfilEncadreur,
  useModifierProfilEncadreur,
  useChangerMotDePasseEncadreur,
} from '../hooks/useEncadreur'
import Button from '@/components/common/Button'
import LoadingSpinner from '@/components/common/LoadingSpinner'

export default function EncadreurProfil() {
  const { data: profil, isLoading } = useMonProfilEncadreur()
  const modifierMutation             = useModifierProfilEncadreur()
  const mdpMutation                  = useChangerMotDePasseEncadreur()

  const [form, setForm]    = useState({ nom: '', prenom: '', telephone: '' })
  const [mdp, setMdp]      = useState({ ancien: '', nouveau: '', confirmer: '' })
  const [mdpErr, setMdpErr] = useState('')

  useEffect(() => {
    if (profil) {
      setForm({
        nom: profil.nom ?? '',
        prenom: profil.prenom ?? '',
        telephone: profil.telephone ?? '',
      })
    }
  }, [profil])

  const initiales = [profil?.prenom?.[0], profil?.nom?.[0]]
    .filter(Boolean)
    .join('')
    .toUpperCase()

  const handleProfil = (e) => {
    e.preventDefault()
    modifierMutation.mutate(form)
  }

  const handleMdp = (e) => {
    e.preventDefault()
    setMdpErr('')
    if (mdp.nouveau !== mdp.confirmer) {
      setMdpErr('Les mots de passe ne correspondent pas')
      return
    }
    if (mdp.nouveau.length < 8) {
      setMdpErr('Le mot de passe doit contenir au moins 8 caractères')
      return
    }
    mdpMutation.mutate(
      { ancien_mot_de_passe: mdp.ancien, nouveau_mot_de_passe: mdp.nouveau },
      { onSuccess: () => setMdp({ ancien: '', nouveau: '', confirmer: '' }) }
    )
  }

  if (isLoading) return <LoadingSpinner />

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-bold text-gray-900 mb-1">Mon profil</h1>
      <p className="text-gray-400 text-sm mb-6">Gérez vos informations personnelles</p>

      {/* Avatar + email */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-5 flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-hrblue flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
          {initiales || '?'}
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-lg">
            {profil?.prenom} {profil?.nom}
          </p>
          <p className="text-sm text-gray-400">{profil?.email}</p>
          <span className="inline-block mt-1 text-xs bg-hrblue-50 text-hrblue px-2 py-0.5 rounded-full font-medium">
            Encadreur
          </span>
        </div>
      </div>

      {/* Formulaire profil */}
      <form onSubmit={handleProfil} className="bg-white rounded-xl border border-gray-100 p-6 mb-5 space-y-4">
        <h3 className="font-semibold text-gray-900 text-sm mb-3">Informations personnelles</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Prénom</label>
            <input
              type="text"
              value={form.prenom}
              onChange={(e) => setForm({ ...form, prenom: e.target.value })}
              required
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Nom</label>
            <input
              type="text"
              value={form.nom}
              onChange={(e) => setForm({ ...form, nom: e.target.value })}
              required
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-500 mb-1">Téléphone</label>
            <input
              type="tel"
              value={form.telephone}
              onChange={(e) => setForm({ ...form, telephone: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-500 mb-1">Email</label>
            <input
              type="email"
              value={profil?.email ?? ''}
              disabled
              className="w-full border rounded-lg px-3 py-2 text-sm bg-gray-50 text-gray-400"
            />
          </div>
        </div>
        <div className="flex justify-end pt-1">
          <Button type="submit" variant="primary" loading={modifierMutation.isPending}>
            Sauvegarder
          </Button>
        </div>
      </form>

      {/* Changer mot de passe */}
      <form onSubmit={handleMdp} className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
        <h3 className="font-semibold text-gray-900 text-sm mb-3">Changer le mot de passe</h3>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Mot de passe actuel</label>
          <input
            type="password"
            value={mdp.ancien}
            onChange={(e) => setMdp({ ...mdp, ancien: e.target.value })}
            required
            autoComplete="current-password"
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Nouveau mot de passe</label>
          <input
            type="password"
            value={mdp.nouveau}
            onChange={(e) => setMdp({ ...mdp, nouveau: e.target.value })}
            required
            autoComplete="new-password"
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Confirmer</label>
          <input
            type="password"
            value={mdp.confirmer}
            onChange={(e) => setMdp({ ...mdp, confirmer: e.target.value })}
            required
            autoComplete="new-password"
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
        </div>
        {mdpErr && <p className="text-xs text-danger">{mdpErr}</p>}
        <div className="flex justify-end pt-1">
          <Button
            type="submit"
            variant="primary"
            loading={mdpMutation.isPending}
            disabled={!mdp.ancien || !mdp.nouveau || !mdp.confirmer}
          >
            Modifier le mot de passe
          </Button>
        </div>
      </form>
    </div>
  )
}
