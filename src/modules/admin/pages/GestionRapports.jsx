import { useState } from 'react'
import { FileCheck, Download, Award } from 'lucide-react'
import {
  useInscriptions,
  useRapports,
  useGenererAttestation,
  useEvaluations,
  useResumePresences,
} from '../hooks/useAdmin'
import Badge from '@/components/common/Badge'
import Button from '@/components/common/Button'
import LoadingSpinner from '@/components/common/LoadingSpinner'

function RapportDetail({ inscriptionId }) {
  const { data: rapports, isLoading: loadRapport } = useRapports(inscriptionId)
  const { data: evaluations }  = useEvaluations(inscriptionId)
  const { data: resume }       = useResumePresences(inscriptionId)
  const genererMutation        = useGenererAttestation()

  if (loadRapport) return <div className="p-8 flex justify-center"><LoadingSpinner /></div>

  const attestation = rapports?.attestation
  const evals = Array.isArray(evaluations) ? evaluations : []
  const noteMoyenne = evals.length > 0
    ? (evals.reduce((s, e) => s + (e.note_globale ?? 0), 0) / evals.length).toFixed(1)
    : null

  return (
    <div className="p-6 space-y-6">
      {/* Statistiques du stage */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-primary-50 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-primary">
            {resume ? `${Math.round(resume.taux_presence_pct)}%` : '—'}
          </p>
          <p className="text-xs text-gray-500 mt-1">Taux de présence</p>
          {resume && (
            <p className="text-xs text-gray-400">
              {resume.jours_presents}/{resume.total_jours} jours
            </p>
          )}
        </div>
        <div className="bg-success-50 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-success">
            {noteMoyenne ? `${noteMoyenne}/20` : '—'}
          </p>
          <p className="text-xs text-gray-500 mt-1">Note moyenne</p>
          <p className="text-xs text-gray-400">{evals.length} évaluation(s)</p>
        </div>
        <div className="bg-accent-50 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-accent">{evals.length}</p>
          <p className="text-xs text-gray-500 mt-1">Évaluations</p>
        </div>
      </div>

      {/* Évaluations */}
      {evals.length > 0 && (
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Détail des évaluations</h4>
          <div className="space-y-2">
            {evals.map((ev) => (
              <div
                key={ev.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <span className="text-sm text-gray-700">Mois {ev.mois}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-900">
                    {ev.note_globale}/20
                  </span>
                  <Badge color={ev.note_globale >= 10 ? 'green' : 'red'}>
                    {ev.note_globale >= 10 ? 'Satisfaisant' : 'Insuffisant'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Attestation */}
      <div className="border-t pt-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-gray-900 flex items-center gap-2">
            <Award size={18} className="text-accent" />
            Attestation de fin de stage
          </h4>
          <Button
            onClick={() => genererMutation.mutate(inscriptionId)}
            loading={genererMutation.isPending}
            variant={attestation ? 'outline' : 'primary'}
          >
            {attestation ? 'Régénérer' : 'Générer l\'attestation'}
          </Button>
        </div>

        {attestation?.url_fichier ? (
          <a
            href={attestation.url_fichier}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-success text-white rounded-lg text-sm hover:bg-success-700 transition-colors"
          >
            <Download size={16} />
            Télécharger l'attestation
          </a>
        ) : (
          <p className="text-sm text-gray-400">Aucune attestation générée</p>
        )}
      </div>
    </div>
  )
}

export default function GestionRapports() {
  const [page, setPage]         = useState(1)
  const [selectedId, setSelectedId] = useState(null)
  const [statutFilter, setStatutFilter] = useState('en_cours')

  const { data, isLoading } = useInscriptions({ page, statut: statutFilter })
  const inscriptions = data?.inscriptions ?? []
  const totalPages   = Math.ceil((data?.total ?? 0) / 20)

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Rapports &amp; Attestations</h1>
        <p className="text-gray-600 mt-1">Suivi des évaluations et génération des attestations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Liste */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-4 border-b bg-gray-50 space-y-2">
            <h3 className="font-semibold text-gray-900">Stagiaires</h3>
            <select
              value={statutFilter}
              onChange={(e) => { setStatutFilter(e.target.value); setSelectedId(null) }}
              className="w-full border rounded-lg px-2 py-1.5 text-sm"
            >
              <option value="en_cours">En cours</option>
              <option value="terminee">Terminés</option>
              <option value="validee">Validés</option>
            </select>
          </div>

          {isLoading ? (
            <div className="p-8 flex justify-center"><LoadingSpinner /></div>
          ) : (
            <div className="divide-y divide-gray-100 max-h-[580px] overflow-y-auto">
              {inscriptions.length === 0 && (
                <p className="p-6 text-center text-gray-400 text-sm">Aucune inscription</p>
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
              <button onClick={() => setPage((p) => p - 1)} disabled={page === 1} className="disabled:opacity-40 text-primary hover:underline">Précédent</button>
              <span className="text-gray-500">Page {page}/{totalPages}</span>
              <button onClick={() => setPage((p) => p + 1)} disabled={page >= totalPages} className="disabled:opacity-40 text-primary hover:underline">Suivant</button>
            </div>
          )}
        </div>

        {/* Détail */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-4 border-b bg-gray-50 flex items-center gap-2">
            <FileCheck size={18} className="text-primary" />
            <h3 className="font-semibold text-gray-900">Rapport de stage</h3>
          </div>
          {selectedId ? (
            <RapportDetail inscriptionId={selectedId} />
          ) : (
            <div className="p-8 text-center text-gray-400 text-sm">
              Sélectionnez un stagiaire pour voir son rapport
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
