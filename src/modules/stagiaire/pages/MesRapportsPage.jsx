import {
  useTableauBord,
  useMesRapports,
  useGenererAttestation,
} from '../hooks/useStagiaire'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import Button from '@/components/common/Button'

export default function MesRapportsPage() {
  const { data: tb, isLoading: tbLoading } = useTableauBord()
  const inscriptionId = tb?.inscription?.id
  const { data: rapports, isLoading } = useMesRapports(inscriptionId)
  const generer = useGenererAttestation()

  const liste = Array.isArray(rapports) ? rapports : []

  if (tbLoading) return <LoadingSpinner />

  if (!inscriptionId) {
    return (
      <div className="max-w-4xl">
        <h1 className="text-xl font-bold text-gray-900 mb-2">Attestations & rapports</h1>
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 text-center">
          <p className="text-amber-800">Aucune inscription active</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Attestations & rapports</h1>
          <p className="text-gray-400 text-sm mt-1">{tb.inscription?.offre?.titre}</p>
        </div>
        <Button
          onClick={() => generer.mutate(inscriptionId)}
          loading={generer.isPending}
        >
          Générer l'attestation
        </Button>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : liste.length === 0 ? (
        <div className="bg-white rounded-xl border border-border p-8 text-center">
          <i className="ti ti-download text-4xl text-primary-200 mb-3 block" />
          <p className="text-gray-500">Aucun rapport disponible pour le moment</p>
        </div>
      ) : (
        <div className="space-y-3">
          {liste.map((rapport) => (
            <div key={rapport.id} className="bg-white rounded-xl border border-border p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">
                  {rapport.type_rapport === 'rapport_stage' ? 'Rapport de stage' : 'Attestation finale'}
                </p>
                <p className="text-xs text-gray-500">
                  Généré le {new Date(rapport.genere_le).toLocaleDateString('fr-FR')}
                </p>
              </div>
              {rapport.url_pdf && (
                <a
                  href={rapport.url_pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary text-sm font-medium hover:underline"
                >
                  Télécharger PDF
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
