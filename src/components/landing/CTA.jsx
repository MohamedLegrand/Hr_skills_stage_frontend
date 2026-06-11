import { Link } from 'react-router-dom'

export default function CTA() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        <div className="bg-gradient-to-br from-primary to-primary-800 rounded-3xl p-12 relative overflow-hidden">
          {/* Cercles décoratifs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

          <div className="relative z-10">
            <span className="inline-block px-3 py-1 bg-white/10 text-white/80 text-xs font-medium rounded-full mb-6">
              Commencer maintenant
            </span>
            <h2 className="text-3xl font-bold text-white mb-4">
              Prêt à digitaliser vos stages ?
            </h2>
            <p className="text-primary-200 text-lg mb-8 max-w-xl mx-auto">
              Rejoignez HR-Skills et simplifiez la gestion de vos stages académiques dès aujourd'hui.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/inscription"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-accent text-white font-medium rounded-xl hover:bg-accent-700 transition-colors"
              >
                Créer mon compte
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                to="/connexion"
                className="inline-flex items-center justify-center px-8 py-3 bg-white/10 text-white font-medium rounded-xl border border-white/20 hover:bg-white/20 transition-colors"
              >
                Se connecter
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}