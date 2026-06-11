import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section id="accueil" className="pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Texte */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 border border-primary-100 mb-6">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <span className="text-primary text-xs font-medium">Plateforme de gestion des stages académiques</span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Gérez vos stages{' '}
              <span className="text-primary">simplement</span>{' '}
              avec HR-Skills
            </h1>

            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Une plateforme complète pour digitaliser et simplifier la gestion
              des stages académiques de 3 mois — de l'inscription à l'attestation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/inscription"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-700 transition-colors text-sm"
              >
                Commencer gratuitement
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                to="/connexion"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary font-medium rounded-lg border border-primary-200 hover:bg-primary-50 transition-colors text-sm"
              >
                Se connecter
              </Link>
            </div>

            {/* Badges confiance */}
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <div className="flex items-center gap-2 text-gray-400 text-xs">
                <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Inscription gratuite
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-xs">
                <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                100% en ligne
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-xs">
                <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Sécurisé
              </div>
            </div>
          </div>

          {/* Illustration / Dashboard mockup */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Carte principale */}
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
                {/* Header mockup */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs text-gray-400 font-medium">Tableau de bord</p>
                    <p className="text-gray-900 font-semibold">Bienvenue, Mohamed</p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center">
                    <span className="text-primary text-sm font-bold">MT</span>
                  </div>
                </div>

                {/* Stats mockup */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { label: 'Stagiaires', value: '24', color: 'text-primary' },
                    { label: 'En cours', value: '18', color: 'text-success' },
                    { label: 'En attente', value: '6', color: 'text-accent' },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-gray-50 rounded-xl p-3 text-center">
                      <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Liste mockup */}
                <div className="space-y-3">
                  {[
                    { nom: 'TAGNE Djimefo', statut: 'Validé', color: 'bg-success-50 text-success-700' },
                    { nom: 'DOUA Adelphe', statut: 'En attente', color: 'bg-warning-50 text-accent-700' },
                    { nom: 'ZOA Paul', statut: 'En cours', color: 'bg-primary-50 text-primary-700' },
                  ].map((item) => (
                    <div key={item.nom} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center">
                          <span className="text-primary text-xs font-bold">{item.nom[0]}</span>
                        </div>
                        <span className="text-sm text-gray-700 font-medium">{item.nom}</span>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.color}`}>
                        {item.statut}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Badge flottant */}
              <div className="absolute -top-4 -right-4 bg-primary rounded-xl shadow-lg p-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>

              {/* Badge notification */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg border border-gray-100 p-3 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-success-50 flex items-center justify-center">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-700">Stage validé !</p>
                  <p className="text-xs text-gray-400">Il y a 2 min</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}