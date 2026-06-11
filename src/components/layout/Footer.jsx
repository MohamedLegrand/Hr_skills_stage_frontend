import { Link } from 'react-router-dom'

export default function Footer() {
  const annee = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Logo + description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">HR</span>
              </div>
              <div>
                <p className="text-white font-bold">HR-Skills</p>
                <p className="text-gray-500 text-xs">Stage Platform</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Plateforme de gestion des stages académiques — HR-Skills SARL.
              Yaoundé, Cameroun.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <a href="mailto:contact@hr-skills.cm" className="text-xs hover:text-white transition-colors">
                contact@hr-skills.cm
              </a>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <p className="text-white text-sm font-medium mb-4">Plateforme</p>
            <ul className="space-y-2">
              {[
                { label: 'Connexion', to: '/connexion' },
                { label: 'Inscription', to: '/inscription' },
                { label: 'Mot de passe oublié', to: '/mot-de-passe-oublie' },
              ].map((lien) => (
                <li key={lien.label}>
                  <Link to={lien.to} className="text-sm hover:text-white transition-colors">
                    {lien.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Informations */}
          <div>
            <p className="text-white text-sm font-medium mb-4">Informations</p>
            <ul className="space-y-2">
              {[
                { label: 'Fonctionnalités', href: '#fonctionnalites' },
                { label: 'Comment ça marche', href: '#acteurs' },
                { label: 'À propos', href: '#stats' },
              ].map((lien) => (
                <li key={lien.label}>
                  <a href={lien.href} className="text-sm hover:text-white transition-colors">
                    {lien.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Ligne de bas */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            © {annee} HR-Skills SARL — Tous droits réservés
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
            <span className="text-xs">Système opérationnel</span>
          </div>
        </div>

      </div>
    </footer>
  )
}