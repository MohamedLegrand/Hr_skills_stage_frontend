const features = [
  {
    titre: 'Gestion des inscriptions',
    description: 'Les stagiaires postulent en ligne. L\'admin valide et assigne un encadreur en un clic.',
    icone: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    couleur: 'bg-primary-50 text-primary',
  },
  {
    titre: 'Dépôt de documents',
    description: 'CV, CNI, diplôme, convention — tout est centralisé et validé en ligne.',
    icone: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
    couleur: 'bg-accent-50 text-accent',
  },
  {
    titre: 'Suivi des présences',
    description: 'L\'encadreur marque les présences quotidiennement. Taux de présence calculé automatiquement.',
    icone: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    couleur: 'bg-success-50 text-success',
  },
  {
    titre: 'Évaluations mensuelles',
    description: 'Évaluation sur 20 points chaque mois avec notes technique, comportement et ponctualité.',
    icone: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    couleur: 'bg-yellow-50 text-yellow-600',
  },
  {
    titre: 'Paiements sécurisés',
    description: 'MTN Mobile Money, Orange Money ou virement bancaire. Reçu PDF généré automatiquement.',
    icone: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
    couleur: 'bg-blue-50 text-blue-600',
  },
  {
    titre: 'Attestations PDF',
    description: 'Convention de stage et attestation de fin générées automatiquement en PDF.',
    icone: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    couleur: 'bg-purple-50 text-purple-600',
  },
]

export default function Features() {
  return (
    <section id="fonctionnalites" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 bg-primary-50 text-primary text-xs font-medium rounded-full mb-4">
            Fonctionnalités
          </span>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Tout ce dont vous avez besoin
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Une solution complète pour gérer les stages académiques de A à Z.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.titre}
              className="p-6 rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all duration-200 group"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.couleur} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                {feature.icone}
              </div>
              <h3 className="text-gray-900 font-semibold mb-2">{feature.titre}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}