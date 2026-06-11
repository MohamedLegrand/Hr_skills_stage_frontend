import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import useLogin from '../hooks/useLogin'

export default function LoginPage() {
  const { login, chargement, erreur, setErreur } = useLogin()
  const location = useLocation()
  const messageSucces = location.state?.message ?? null

  const [form, setForm] = useState({
    courriel:   '',
    motDePasse: '',
  })
  const [afficherMdp, setAfficherMdp] = useState(false)

  const handleChange = (e) => {
    setErreur(null)
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    login(form)
  }

  return (
    <div>
      {/* Titre */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Connexion</h2>
        <p className="text-gray-500 text-sm mt-1">
          Accédez à votre espace HR-Skills
        </p>
      </div>

      {/* Message de succès après inscription */}
      {messageSucces && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2">
          <svg className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <p className="text-green-700 text-sm">{messageSucces}</p>
        </div>
      )}

      {/* Message d'erreur global */}
      {erreur && (
        <div className="mb-4 p-3 bg-danger-50 border border-danger-100 rounded-lg flex items-start gap-2">
          <svg className="w-4 h-4 text-danger mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <p className="text-danger-700 text-sm">{erreur}</p>
        </div>
      )}

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Adresse email
          </label>
          <input
            type="email"
            name="courriel"
            value={form.courriel}
            onChange={handleChange}
            placeholder="vous@exemple.com"
            required
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white
                       focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary
                       placeholder-gray-400 transition-colors"
          />
        </div>

        {/* Mot de passe */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-sm font-medium text-gray-700">
              Mot de passe
            </label>
            <Link
              to="/mot-de-passe-oublie"
              className="text-xs text-primary hover:text-primary-700 transition-colors"
            >
              Mot de passe oublié ?
            </Link>
          </div>
          <div className="relative">
            <input
              type={afficherMdp ? 'text' : 'password'}
              name="motDePasse"
              value={form.motDePasse}
              onChange={handleChange}
              placeholder="Votre mot de passe"
              required
              className="w-full px-3 py-2.5 pr-10 text-sm border border-gray-200 rounded-lg bg-white
                         focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary
                         placeholder-gray-400 transition-colors"
            />
            <button
              type="button"
              onClick={() => setAfficherMdp(!afficherMdp)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {afficherMdp ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Bouton connexion */}
        <button
          type="submit"
          disabled={chargement}
          className="w-full py-2.5 px-4 bg-primary text-white text-sm font-medium rounded-lg
                     hover:bg-primary-700 active:bg-primary-900 transition-colors
                     disabled:opacity-60 disabled:cursor-not-allowed
                     flex items-center justify-center gap-2"
        >
          {chargement ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Connexion en cours...
            </>
          ) : (
            'Se connecter'
          )}
        </button>

      </form>

      {/* Lien inscription */}
      <p className="text-center text-sm text-gray-500 mt-6">
        Pas encore de compte ?{' '}
        <Link to="/inscription" className="text-primary font-medium hover:text-primary-700 transition-colors">
          S'inscrire
        </Link>
      </p>
    </div>
  )
}