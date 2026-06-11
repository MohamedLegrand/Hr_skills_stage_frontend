import { useTableauBord, useMaConvention } from '../hooks/useStagiaire'
import LoadingSpinner from '@/components/common/LoadingSpinner'

export default function ConventionPage() {
  const { data: tb, isLoading: tbLoading } = useTableauBord()
  const inscriptionId = tb?.inscription?.id
  const { data: convention, isLoading, isError } = useMaConvention(inscriptionId)

  if (tbLoading) return <LoadingSpinner />

  if (!inscriptionId) {
    return (
      <div className="max-w-4xl">
        <h1 className="text-xl font-bold text-gray-900 mb-2">Ma convention</h1>
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 text-center">
          <p className="text-amber-800">Aucune inscription active</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl">
      <h1 className="text-xl font-bold text-gray-900 mb-1">Ma convention</h1>
      <p className="text-gray-400 text-sm mb-6">{tb.inscription?.offre?.titre}</p>

      {isLoading && <LoadingSpinner />}

      {isError && !isLoading && (
        <div className="bg-white rounded-xl border border-border p-8 text-center">
          <i className="ti ti-file-certificate text-4xl text-primary-200 mb-3 block" />
          <p className="font-medium text-gray-900">Convention non disponible</p>
          <p className="text-gray-500 text-sm mt-1">
            La convention sera générée après validation de votre inscription et paiement
          </p>
        </div>
      )}

      {convention && (
        <div className="bg-white rounded-xl border border-border p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Stagiaire</p>
              <p className="font-medium">{convention.stagiaire_nom ?? tb.inscription?.stagiaire?.nom_complet}</p>
            </div>
            <div>
              <p className="text-gray-500">Offre</p>
              <p className="font-medium">{convention.offre_titre ?? tb.inscription?.offre?.titre}</p>
            </div>
            <div>
              <p className="text-gray-500">Période</p>
              <p className="font-medium">
                {convention.date_debut ?? tb.inscription?.offre?.date_debut} →{' '}
                {convention.date_fin ?? tb.inscription?.offre?.date_fin}
              </p>
            </div>
            <div>
              <p className="text-gray-500">Statut</p>
              <p className="font-medium">{convention.statut ?? 'En cours'}</p>
            </div>
          </div>
          {convention.url_pdf && (
            <a
              href={convention.url_pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 text-sm"
            >
              <i className="ti ti-download" aria-hidden="true" />
              Télécharger la convention (PDF)
            </a>
          )}
        </div>
      )}
    </div>
  )
}
