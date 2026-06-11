import { Link } from 'react-router-dom'
import useAuthStore from '@/store/authStore'
import { useTableauBordEncadreur } from '../hooks/useEncadreur'
import LoadingSpinner from '@/components/common/LoadingSpinner'

const StatCard = ({ label, valeur, sous, couleur = 'text-primary' }) => (
  <div className="bg-white rounded-xl border border-gray-100 p-4">
    <p className="text-xs text-gray-400 mb-1">{label}</p>
    <p className={`text-2xl font-bold ${couleur}`}>{valeur}</p>
    {sous && <p className={`text-xs mt-1 ${couleur} opacity-70`}>{sous}</p>}
  </div>
)

export default function EncadreurDashboard() {
  const utilisateur = useAuthStore((s) => s.utilisateur)
  const { data: tb, isLoading, isError } = useTableauBordEncadreur()

  if (isLoading) return <LoadingSpinner />

  if (isError) return (
    <div className="bg-danger-50 border border-danger-100 rounded-xl p-6 text-center">
      <p className="text-danger font-medium">Impossible de charger le tableau de bord</p>
    </div>
  )

  const stagiaires = tb?.stagiaires ?? []

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Bandeau de bienvenue */}
      <div className="bg-hrblue rounded-xl p-5">
        <h2 className="text-white font-bold text-lg">
          Bienvenue, {utilisateur?.prenom} 👋
        </h2>
        <p className="text-hrblue-100 text-sm mt-0.5">
          Vous encadrez {tb?.total_stagiaires ?? stagiaires.length} stagiaire(s)
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          label="Mes stagiaires"
          valeur={tb?.total_stagiaires ?? stagiaires.length}
          couleur="text-hrblue"
        />
        <StatCard
          label="Taux de présence moyen"
          valeur={tb?.taux_presence_moyen != null ? `${Math.round(tb.taux_presence_moyen)}%` : '—'}
          couleur="text-success"
        />
        <StatCard
          label="Évaluations à faire"
          valeur={tb?.evaluations_en_attente ?? '—'}
          couleur="text-accent"
        />
        <StatCard
          label="Documents à valider"
          valeur={tb?.documents_en_attente ?? '—'}
          couleur="text-warning"
        />
      </div>

      {/* Liste rapide des stagiaires */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-gray-900">Mes stagiaires</h3>
          <Link to="/encadreur/stagiaires" className="text-xs text-primary hover:text-primary-700">
            Voir tout →
          </Link>
        </div>

        {stagiaires.length === 0 ? (
          <p className="text-center text-gray-400 text-sm py-6">
            Aucun stagiaire assigné pour le moment
          </p>
        ) : (
          <div className="space-y-2">
            {stagiaires.slice(0, 5).map((s) => (
              <div
                key={s.id}
                className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"
              >
                <div className="w-8 h-8 rounded-full bg-hrblue-50 flex items-center justify-center text-hrblue text-xs font-bold flex-shrink-0">
                  {s.stagiaire?.prenom?.[0]?.toUpperCase() ?? '?'}
                  {s.stagiaire?.nom?.[0]?.toUpperCase() ?? ''}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {s.stagiaire?.nom_complet ?? `${s.stagiaire?.prenom} ${s.stagiaire?.nom}`}
                  </p>
                  <p className="text-xs text-gray-400 truncate">{s.offre?.titre}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  s.statut === 'en_cours'
                    ? 'bg-success-50 text-success-700'
                    : 'bg-gray-100 text-gray-500'
                }`}>
                  {s.statut === 'en_cours' ? 'En cours' : s.statut}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Raccourcis */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { to: '/encadreur/stagiaires',  label: 'Mes stagiaires', icone: 'ti-users',          bg: 'bg-hrblue-50',   txt: 'text-hrblue' },
          { to: '/encadreur/presences',   label: 'Présences',      icone: 'ti-calendar-check', bg: 'bg-success-50',  txt: 'text-success' },
          { to: '/encadreur/evaluations', label: 'Évaluations',    icone: 'ti-clipboard-check',bg: 'bg-accent-50',   txt: 'text-accent' },
          { to: '/encadreur/rapports',    label: 'Rapports',       icone: 'ti-chart-line',     bg: 'bg-primary-50',  txt: 'text-primary' },
        ].map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="bg-white rounded-xl border border-gray-100 p-4 flex flex-col items-center gap-2 hover:border-primary-200 hover:shadow-sm transition-all text-center"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.bg}`}>
              <i className={`ti ${item.icone} text-lg ${item.txt}`} aria-hidden="true" />
            </div>
            <span className="text-xs font-medium text-gray-700">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
