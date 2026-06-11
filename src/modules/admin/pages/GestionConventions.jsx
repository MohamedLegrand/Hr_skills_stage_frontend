import { useState } from 'react'
import { FileText, Download, RefreshCw } from 'lucide-react'
import { useInscriptions, useConvention, useGenererConvention } from '../hooks/useAdmin'
import Badge from '@/components/common/Badge'
import Button from '@/components/common/Button'
import LoadingSpinner from '@/components/common/LoadingSpinner'

const STATUTS_VALIDES = ['validee', 'en_cours']

function ConventionDetail({ inscriptionId }) {
  const { data, isLoading, isError } = useConvention(inscriptionId)
  const genererMutation = useGenererConvention()

  if (isLoading) return <div className="p-8 text-center"><LoadingSpinner /></div>

  if (isError || !data) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500 mb-4">Aucune convention générée pour ce stagiaire.</p>
        <Button
          onClick={() => genererMutation.mutate({ inscription_id: inscriptionId })}
          loading={genererMutation.isPending}
        >
          <RefreshCw size={16} className="mr-2" />
          Générer la convention
        </Button>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Numéro</p>
          <p className="font-medium text-gray-900">{data.numero_convention ?? '—'}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Date de génération</p>
          <p className="font-medium text-gray-900">
            {data.date_generation
              ? new Date(data.date_generation).toLocaleDateString('fr-FR')
              : '—'}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Statut</p>
          <Badge color={data.signee ? 'green' : 'yellow'}>
            {data.signee ? 'Signée' : 'En attente de signature'}
          </Badge>
        </div>
      </div>

      {data.url_fichier && (
        <a
          href={data.url_fichier}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-700 transition-colors"
        >
          <Download size={16} />
          Télécharger la convention
        </a>
      )}

      <div className="pt-2">
        <Button
          variant="outline"
          onClick={() => genererMutation.mutate({ inscription_id: inscriptionId })}
          loading={genererMutation.isPending}
        >
          <RefreshCw size={16} className="mr-2" />
          Régénérer
        </Button>
      </div>
    </div>
  )
}

export default function GestionConventions() {
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState(null)

  const { data, isLoading } = useInscriptions({ page, statut: 'validee' })
  const inscriptions = data?.inscriptions ?? []
  const totalPages = Math.ceil((data?.total ?? 0) / 20)

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestion des conventions</h1>
        <p className="text-gray-600 mt-1">Génération et suivi des conventions de stage</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Liste des stagiaires */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-4 border-b bg-gray-50">
            <h3 className="font-semibold text-gray-900">Stagiaires (stages validés)</h3>
          </div>

          {isLoading ? (
            <div className="p-8 flex justify-center"><LoadingSpinner /></div>
          ) : (
            <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
              {inscriptions.length === 0 && (
                <p className="p-6 text-center text-gray-400 text-sm">
                  Aucune inscription validée
                </p>
              )}
              {inscriptions.map((ins) => (
                <button
                  key={ins.id}
                  onClick={() => setSelectedId(ins.id)}
                  className={`w-full text-left p-4 hover:bg-gray-50 transition-colors ${
                    selectedId === ins.id ? 'bg-primary-50 border-l-2 border-primary' : ''
                  }`}
                >
                  <p className="font-medium text-gray-900 text-sm">
                    {ins.stagiaire?.nom_complet ?? `${ins.stagiaire?.prenom} ${ins.stagiaire?.nom}`}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{ins.offre?.titre}</p>
                </button>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="p-3 border-t flex justify-between items-center text-sm">
              <button
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 1}
                className="disabled:opacity-40 text-primary hover:underline"
              >
                Précédent
              </button>
              <span className="text-gray-500">Page {page}/{totalPages}</span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= totalPages}
                className="disabled:opacity-40 text-primary hover:underline"
              >
                Suivant
              </button>
            </div>
          )}
        </div>

        {/* Détail de la convention */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-4 border-b bg-gray-50 flex items-center gap-2">
            <FileText size={18} className="text-primary" />
            <h3 className="font-semibold text-gray-900">Convention de stage</h3>
          </div>
          {selectedId ? (
            <ConventionDetail inscriptionId={selectedId} />
          ) : (
            <div className="p-8 text-center text-gray-400 text-sm">
              Sélectionnez un stagiaire pour gérer sa convention
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
