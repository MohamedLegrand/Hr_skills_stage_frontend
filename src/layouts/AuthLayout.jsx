import { Outlet, Link } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-surface flex">

      {/* Panneau gauche — branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-primary-800 flex-col justify-between p-12">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/images/logo.jpeg"
            alt="HR-Skills"
            className="w-10 h-10 rounded-xl object-cover"
          />
          <div>
            <p className="text-white font-bold text-lg">HR-Skills</p>
            <p className="text-primary-200 text-xs">Stage Platform</p>
          </div>
        </Link>

        {/* Message central */}
        <div>
          <h1 className="text-4xl font-bold text-white leading-tight mb-4">
            Gérez vos stages<br />académiques<br />
            <span className="text-accent">simplement.</span>
          </h1>
          <p className="text-primary-200 text-lg leading-relaxed">
            Une plateforme complète pour les stagiaires,
            encadreurs et administrateurs.
          </p>
        </div>

        {/* Stats bas */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { val: '500+', label: 'Stagiaires' },
            { val: '50+',  label: 'Entreprises' },
            { val: '98%',  label: 'Satisfaction' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-2xl font-bold text-white">{s.val}</p>
              <p className="text-primary-300 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Panneau droit — formulaire */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 lg:p-12">
        {/* Logo mobile uniquement */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <img
            src="/images/logo.jpeg"
            alt="HR-Skills"
            className="w-9 h-9 rounded-lg object-cover"
          />
          <span className="text-primary font-bold text-lg">HR-Skills</span>
        </div>

        {/* Contenu de la page (LoginPage, RegisterPage...) */}
        <div className="w-full max-w-md">
          <Outlet />
        </div>

        {/* Lien retour accueil */}
        <Link
          to="/"
          className="mt-8 text-sm text-gray-400 hover:text-primary transition-colors flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Retour à l'accueil
        </Link>
      </div>

    </div>
  )
}