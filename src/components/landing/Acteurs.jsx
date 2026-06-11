const acteurs = [
  {
    role: 'Stagiaire',
    emoji: '🎓',
    couleurBg: 'bg-primary-50',
    couleurBorder: 'border-primary-200',
    couleurBadge: 'bg-primary text-white',
    description: 'Postule aux offres de stage, dépose ses documents, suit l\'avancement de son dossier et télécharge ses attestations.',
    actions: [
      'Consulter les offres disponibles',
      'Postuler et suivre son inscription',
      'Déposer ses documents PDF',
      'Effectuer son paiement en ligne',
      'Télécharger sa convention et attestation',
    ],
  },
  {
    role: 'Encadreur',
    emoji: '👨‍💼',
    couleurBg: 'bg-accent-50',
    couleurBorder: 'border-accent-200',
    couleurBadge: 'bg-accent text-white',
    description: 'Supervise les stagiaires qui lui sont assignés, valide leurs documents, marque les présences et saisit les évaluations.',
    actions: [
      'Voir ses stagiaires assignés',
      'Valider ou rejeter les documents',
      'Marquer les présences quotidiennes',
      'Saisir les évaluations mensuelles',
      'Télécharger les rapports',
    ],
  },
  {
    role: 'Administrateur',
    emoji: '⚙️',
    couleurBg: 'bg-success-50',
    couleurBorder: 'border-success-200',
    couleurBadge: 'bg-success text-white',
    description: 'Gère toute la plateforme — crée les offres, valide les inscriptions, assigne les encadreurs et suit les statistiques globales.',
    actions: [
      'Créer et gérer les offres de stage',
      'Valider les inscriptions et assigner les encadreurs',
      'Gérer tous les utilisateurs',
      'Suivre les paiements et recettes',
      'Consulter le journal d\'audit',
    ],
  },
]

export default function Acteurs() {
  return (
    <section id="acteurs" className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 bg-primary-50 text-primary text-xs font-medium rounded-full mb-4">
            Comment ça marche
          </span>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Une plateforme, trois espaces dédiés
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Chaque acteur dispose d'un espace personnalisé adapté à son rôle.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {acteurs.map((acteur) => (
            <div
              key={acteur.role}
              className={`bg-white rounded-2xl border ${acteur.couleurBorder} p-6 hover:shadow-lg transition-shadow duration-200`}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl ${acteur.couleurBg} flex items-center justify-center text-2xl`}>
                  {acteur.emoji}
                </div>
                <div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${acteur.couleurBadge}`}>
                    {acteur.role}
                  </span>
                </div>
              </div>

              <p className="text-gray-500 text-sm leading-relaxed mb-5">
                {acteur.description}
              </p>

              <ul className="space-y-2">
                {acteur.actions.map((action) => (
                  <li key={action} className="flex items-start gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-success mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {action}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}