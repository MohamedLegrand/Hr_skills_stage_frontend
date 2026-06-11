import { useState } from 'react'
import { Link } from 'react-router-dom'
import useRegister from '../hooks/useRegister'

export default function RegisterPage() {
  const { register, chargement, erreur, setErreur } = useRegister()

  const [form, setForm] = useState({
    nom:             '',
    prenom:          '',
    courriel:        '',
    telephone:       '',
    motDePasse:      '',
    confirmationMdp: '',
  })
  const [afficherMdp, setAfficherMdp] = useState(false)
  const [erreursMdp,  setErreursMdp]  = useState([])

  const handleChange = (e) => {
    setErreur(null)
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))

    // Validation mot de passe en temps réel
    if (name === 'motDePasse') {
      const errs = []
      if (value.length < 8)           errs.push('Au moins 8 caractères')
      if (!/[A-Z]/.test(value))       errs.push('Au moins 1 majuscule')
      if (!/[0-9]/.test(value))       errs.push('Au moins 1 chiffre')
      setErreursMdp(errs)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (form.motDePasse !== form.confirmationMdp) {
      setErreur('Les mots de passe ne correspondent pas.')
      return
    }
    if (erreursMdp.length > 0) {
      setErreur('Veuillez corriger le mot de passe.')
      return
    }

    register(form)
  }

  return (
    <div>
      {/* Titre */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Créer un compte</h2>
        <p className="text-gray-500 text-sm mt-1">
          Inscription réservée aux stagiaires
        </p>
      </div>

      {/* Erreur globale */}
      {erreur && (
        <div className="mb-4 p-3 bg-danger-50 border border-danger-100 rounded-lg flex items-start gap-2">
          <svg className="w-4 h-4 text-danger mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <p className="text-danger-700 text-sm">{erreur}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Nom + Prénom */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
            <input
              type="text" name="nom" value={form.nom}
              onChange={handleChange} placeholder="DUPONT" required
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white
                         focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary
                         placeholder-gray-400 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
            <input
              type="text" name="prenom" value={form.prenom}
              onChange={handleChange} placeholder="Jean" required
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white
                         focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary
                         placeholder-gray-400 transition-colors"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Adresse email</label>
          <input
            type="email" name="courriel" value={form.courriel}
            onChange={handleChange} placeholder="vous@exemple.com" required
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white
                       focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary
                       placeholder-gray-400 transition-colors"
          />
        </div>

        {/* Téléphone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Téléphone <span className="text-gray-400 font-normal">(optionnel)</span>
          </label>
          <input
            type="tel" name="telephone" value={form.telephone}
            onChange={handleChange} placeholder="+237 6XX XXX XXX"
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white
                       focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary
                       placeholder-gray-400 transition-colors"
          />
        </div>

        {/* Mot de passe */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
          <div className="relative">
            <input
              type={afficherMdp ? 'text' : 'password'}
              name="motDePasse" value={form.motDePasse}
              onChange={handleChange} placeholder="Min. 8 caractères" required
              className={`w-full px-3 py-2.5 pr-10 text-sm border rounded-lg bg-white
                          focus:outline-none focus:ring-2 focus:border-primary
                          placeholder-gray-400 transition-colors
                          ${erreursMdp.length > 0 && form.motDePasse
                            ? 'border-danger-300 focus:ring-danger-200'
                            : 'border-gray-200 focus:ring-primary-200'}`}
            />
            <button type="button" onClick={() => setAfficherMdp(!afficherMdp)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {afficherMdp
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  : <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></>
                }
              </svg>
            </button>
          </div>
          {/* Règles mot de passe */}
          {form.motDePasse && (
            <div className="mt-2 space-y-1">
              {[
                { ok: form.motDePasse.length >= 8,      txt: 'Au moins 8 caractères' },
                { ok: /[A-Z]/.test(form.motDePasse),    txt: 'Au moins 1 majuscule' },
                { ok: /[0-9]/.test(form.motDePasse),    txt: 'Au moins 1 chiffre' },
              ].map((r) => (
                <div key={r.txt} className="flex items-center gap-1.5">
                  <svg className={`w-3.5 h-3.5 ${r.ok ? 'text-success' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className={`text-xs ${r.ok ? 'text-success' : 'text-gray-400'}`}>{r.txt}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Confirmation */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Confirmer le mot de passe</label>
          <input
            type="password" name="confirmationMdp" value={form.confirmationMdp}
            onChange={handleChange} placeholder="Répétez le mot de passe" required
            className={`w-full px-3 py-2.5 text-sm border rounded-lg bg-white
                        focus:outline-none focus:ring-2 focus:border-primary
                        placeholder-gray-400 transition-colors
                        ${form.confirmationMdp && form.confirmationMdp !== form.motDePasse
                          ? 'border-danger-300 focus:ring-danger-200'
                          : 'border-gray-200 focus:ring-primary-200'}`}
          />
          {form.confirmationMdp && form.confirmationMdp !== form.motDePasse && (
            <p className="text-xs text-danger mt-1">Les mots de passe ne correspondent pas</p>
          )}
        </div>

        {/* Bouton */}
        <button
          type="submit" disabled={chargement}
          className="w-full py-2.5 px-4 bg-primary text-white text-sm font-medium rounded-lg
                     hover:bg-primary-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed
                     flex items-center justify-center gap-2"
        >
          {chargement ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Inscription en cours...
            </>
          ) : "Créer mon compte"}
        </button>

      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        Déjà un compte ?{' '}
        <Link to="/connexion" className="text-primary font-medium hover:text-primary-700 transition-colors">
          Se connecter
        </Link>
      </p>
    </div>
  )
}