import { Link } from 'react-router-dom'
import { useMesInscriptions } from '../hooks/useStagiaire'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import Badge from '@/components/common/Badge'

const STATUTS = {
  en_attente: { label: 'En attente', color: 'yellow' },
  validee:    { label: 'Validée', color: 'green' },
  refusee:    { label: 'Refusée', color: 'red' },
  en_cours:   { label: 'En cours', color: 'blue' },
  terminee:   { label: 'Terminée', color: 'gray' },
}

export default function MesInscriptionsPage() {
  const { data, isLoading, isError } = useMesInscriptions()
  const inscriptions = data?.inscriptions ?? []

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Mes inscriptions</h1>
          <p className="text-gray-400 text-sm mt-1">Suivi de vos demandes de stage</p>
        </div>
        <Link
          to="/stagiaire/inscriptions/postuler"
          className="btn-primary text-sm"
        >
          Postuler à un stage
        </Link>
      </div>

      {isLoading && <LoadingSpinner />}

      {isError && (
        <div className="bg-danger-50 border border-danger-100 rounded-xl p-6 text-center text-danger">
          Impossible de charger vos inscriptions
        </div>
      )}

      {!isLoading && !isError && inscriptions.length === 0 && (
        <div className="bg-white rounded-xl border border-border p-8 text-center">
          <i className="ti ti-file-description text-4xl text-primary-200 mb-3 block" />
          <p className="font-medium text-gray-900 mb-2">Aucune inscription</p>
          <p className="text-gray-500 text-sm mb-4">Consultez les offres disponibles et postulez</p>
          <Link to="/stagiaire/inscriptions/postuler" className="btn-primary text-sm inline-block">
            Voir les offres
          </Link>
        </div>
      )}

      <div className="space-y-4">
        {inscriptions.map((ins) => {
          const s = STATUTS[ins.statut] ?? { label: ins.statut, color: 'gray' }
          return (
            <div key={ins.id} className="bg-white rounded-xl border border-border p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-gray-900">{ins.offre?.titre}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{ins.offre?.domaine}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    Soumis le {new Date(ins.date_soumission).toLocaleDateString('fr-FR')}
                  </p>
                  {ins.motif_refus && (
                    <p className="text-sm text-danger mt-2">Motif : {ins.motif_refus}</p>
                  )}
                </div>
                <Badge color={s.color}>{s.label}</Badge>
              </div>
              {ins.offre?.date_debut && (
                <p className="text-xs text-gray-500 mt-3">
                  Période : {ins.offre.date_debut} → {ins.offre.date_fin}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
