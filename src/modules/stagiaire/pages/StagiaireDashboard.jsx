import { Link } from 'react-router-dom'
import useAuthStore from '@/store/authStore'
import {
  useTableauBord,
  useMesDocuments,
  useResumePresences,
  useMesEvaluations,
  useHistoriquePaiements,
} from '../hooks/useStagiaire'
import LoadingSpinner from '@/components/common/LoadingSpinner'

const StatCard = ({ label, valeur, sous, couleur = 'text-primary' }) => (
  <div className="bg-white rounded-xl border border-gray-100 p-4">
    <p className="text-xs text-gray-400 mb-1">{label}</p>
    <p className={`text-2xl font-bold ${couleur}`}>{valeur}</p>
    {sous && <p className={`text-xs mt-1 ${couleur} opacity-80`}>{sous}</p>}
  </div>
)

const BadgeStatut = ({ statut }) => {
  const config = {
    valide:     { bg: 'bg-success-50 text-success-700',  label: 'Validé' },
    en_attente: { bg: 'bg-amber-50 text-amber-700',      label: 'En attente' },
    rejete:     { bg: 'bg-danger-50 text-danger-700',    label: 'Rejeté' },
  }
  const c = config[statut] ?? { bg: 'bg-gray-100 text-gray-500', label: 'Manquant' }
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.bg}`}>
      {c.label}
    </span>
  )
}

const BarreProgression = ({ label, pct, couleur = 'bg-primary' }) => (
  <div className="mb-3 last:mb-0">
    <div className="flex justify-between mb-1">
      <span className="text-xs text-gray-500">{label}</span>
      <span className="text-xs font-medium text-gray-700">{Math.round(pct)}%</span>
    </div>
    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
      <div className={`h-full ${couleur} rounded-full transition-all`} style={{ width: `${pct}%` }} />
    </div>
  </div>
)

const TYPES_DOCUMENTS = [
  { code: 'cv',              label: 'CV' },
  { code: 'lettre_motiv',    label: 'Lettre de motivation' },
  { code: 'cni',             label: 'CNI' },
  { code: 'releve_notes',    label: 'Relevé de notes' },
  { code: 'convention',      label: 'Convention de stage' },
  { code: 'rapport_stage',   label: 'Rapport de stage' },
  { code: 'attestation_fin', label: 'Attestation finale' },
]

export default function StagiaireDashboard() {
  const utilisateur = useAuthStore((s) => s.utilisateur)
  const { data: tb, isLoading, isError } = useTableauBord()

  const inscriptionId = tb?.inscription?.id
  const { data: docsData }      = useMesDocuments(inscriptionId)
  const { data: resume }        = useResumePresences(inscriptionId)
  const { data: evaluations }   = useMesEvaluations(inscriptionId)
  const { data: paiements }     = useHistoriquePaiements(inscriptionId)

  const documents    = docsData?.documents ?? []
  const paiementConf = paiements?.paiements?.find((p) => p.statut === 'confirme')
  const note1        = Array.isArray(evaluations) ? evaluations.find((e) => e.mois === 1) : null
  const inscription  = tb?.inscription

  const docsValides = documents.filter((d) => d.statut === 'valide').length
  const pctDossier  = TYPES_DOCUMENTS.length > 0
    ? Math.round((docsValides / TYPES_DOCUMENTS.length) * 100)
    : tb?.progression_pct ?? 0

  let pctDuree = 0
  if (inscription?.offre?.date_debut && inscription?.offre?.date_fin) {
    const debut  = new Date(inscription.offre.date_debut)
    const fin    = new Date(inscription.offre.date_fin)
    const auj    = new Date()
    const total  = fin - debut
    const ecoule = Math.min(auj - debut, total)
    pctDuree     = total > 0 ? Math.round(Math.max(0, (ecoule / total) * 100)) : 0
  }

  if (isLoading) return <LoadingSpinner />

  if (isError) return (
    <div className="bg-danger-50 border border-danger-100 rounded-xl p-6 text-center">
      <p className="text-danger font-medium">Impossible de charger le tableau de bord</p>
      <p className="text-danger-700 text-sm mt-1">Vérifiez que le backend est démarré sur le port 8000</p>
    </div>
  )

  return (
    <div className="space-y-5 max-w-6xl">
      <div className="bg-primary rounded-xl p-5 flex items-center justify-between">
        <div>
          <h2 className="text-white font-bold text-lg">
            Bienvenue, {utilisateur?.prenom} 👋
          </h2>
          <p className="text-primary-200 text-sm mt-0.5">
            {inscription
              ? `Stage — ${inscription.offre?.titre ?? inscription.offre?.domaine ?? ''}`
              : 'Aucun stage actif — postulez à une offre'}
          </p>
        </div>
        {!inscription && (
          <Link
            to="/stagiaire/inscriptions/postuler"
            className="bg-white text-primary text-sm font-medium px-4 py-2 rounded-lg hover:bg-primary-50"
          >
            Voir les offres
          </Link>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          label="Dossier complet"
          valeur={`${pctDossier}%`}
          sous={`${tb?.documents_valides ?? docsValides}/${tb?.documents_total ?? TYPES_DOCUMENTS.length} documents`}
          couleur="text-primary"
        />
        <StatCard
          label="Taux de présence"
          valeur={resume ? `${Math.round(resume.taux_presence_pct)}%` : '—'}
          sous={resume ? `${resume.jours_presents}/${resume.total_jours} jours` : 'Aucune donnée'}
          couleur="text-success"
        />
        <StatCard
          label={note1 ? 'Note mois 1' : 'Évaluation'}
          valeur={note1 ? `${note1.note_globale}/20` : '—'}
          sous={note1 ? (note1.note_globale >= 10 ? 'Satisfaisant' : 'À améliorer') : 'Non évalué'}
          couleur={note1 && note1.note_globale >= 10 ? 'text-success' : 'text-gray-500'}
        />
        <StatCard
          label="Paiement"
          valeur={paiementConf ? '✓' : '—'}
          sous={paiementConf ? 'Confirmé' : 'En attente'}
          couleur={paiementConf ? 'text-success' : 'text-amber-500'}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900 flex items-center gap-2">
              <i className="ti ti-files text-primary text-lg" aria-hidden="true" />
              Mes documents
            </h3>
            <Link to="/stagiaire/documents" className="text-xs text-primary hover:text-primary-700">
              Gérer →
            </Link>
          </div>
          <div className="space-y-2">
            {TYPES_DOCUMENTS.map((type) => {
              const doc = documents.find((d) => d.type_code === type.code)
              return (
                <div key={type.code} className="flex items-center gap-3 py-1.5 border-b border-gray-50 last:border-0">
                  <div className="w-7 h-7 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <i className="ti ti-file text-primary text-sm" aria-hidden="true" />
                  </div>
                  <span className="flex-1 text-sm text-gray-700">{type.label}</span>
                  <BadgeStatut statut={doc?.statut} />
                </div>
              )
            })}
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-4">
              <i className="ti ti-chart-line text-primary text-lg" aria-hidden="true" />
              Progression du stage
            </h3>
            <BarreProgression label="Dossier complet" pct={pctDossier} couleur="bg-primary" />
            <BarreProgression label="Durée écoulée" pct={pctDuree} couleur="bg-success" />
            <BarreProgression
              label="Évaluations complétées"
              pct={((Array.isArray(evaluations) ? evaluations.length : 0) / 3) * 100}
              couleur="bg-accent"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { to: '/stagiaire/inscriptions',  label: 'Mes inscriptions', icone: 'ti-file-description', couleur: 'text-primary bg-primary-50' },
          { to: '/stagiaire/documents',     label: 'Déposer un doc',   icone: 'ti-upload',           couleur: 'text-accent bg-accent-50' },
          { to: '/stagiaire/paiement',      label: 'Paiement',         icone: 'ti-credit-card',      couleur: 'text-success bg-success-50' },
          { to: '/stagiaire/convention',    label: 'Ma convention',    icone: 'ti-file-certificate', couleur: 'text-blue-600 bg-blue-50' },
        ].map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="bg-white rounded-xl border border-gray-100 p-4 flex flex-col items-center gap-2 hover:border-primary-200 hover:shadow-sm transition-all text-center"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.couleur.split(' ')[1]}`}>
              <i className={`ti ${item.icone} text-lg ${item.couleur.split(' ')[0]}`} aria-hidden="true" />
            </div>
            <span className="text-xs font-medium text-gray-700">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
