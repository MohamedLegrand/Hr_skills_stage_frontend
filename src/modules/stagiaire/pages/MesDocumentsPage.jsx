import { useRef } from 'react'
import { useTableauBord, useMesDocuments, useDeposerDocument } from '../hooks/useStagiaire'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import Badge from '@/components/common/Badge'
import Button from '@/components/common/Button'

const TYPES = [
  { code: 'cv',              label: 'CV', obligatoire: true },
  { code: 'lettre_motiv',    label: 'Lettre de motivation', obligatoire: true },
  { code: 'cni',             label: 'CNI', obligatoire: true },
  { code: 'releve_notes',    label: 'Relevé de notes', obligatoire: true },
  { code: 'convention',      label: 'Convention de stage', obligatoire: false },
  { code: 'rapport_stage',   label: 'Rapport de stage', obligatoire: false },
  { code: 'attestation_fin', label: 'Attestation finale', obligatoire: false },
]

const STATUTS = {
  valide:     { label: 'Validé', color: 'green' },
  en_attente: { label: 'En attente', color: 'yellow' },
  rejete:     { label: 'Rejeté', color: 'red' },
}

export default function MesDocumentsPage() {
  const fileRefs = useRef({})
  const { data: tb, isLoading: tbLoading } = useTableauBord()
  const inscriptionId = tb?.inscription?.id
  const { data: docsData, isLoading: docsLoading } = useMesDocuments(inscriptionId)
  const deposer = useDeposerDocument()

  const documents = docsData?.documents ?? []

  const handleUpload = (typeCode) => {
    const input = fileRefs.current[typeCode]
    const fichier = input?.files?.[0]
    if (!fichier || !inscriptionId) return
    deposer.mutate({ inscriptionId, typeCode, fichier }, {
      onSuccess: () => { if (input) input.value = '' },
    })
  }

  if (tbLoading) return <LoadingSpinner />

  if (!inscriptionId) {
    return (
      <div className="max-w-4xl">
        <h1 className="text-xl font-bold text-gray-900 mb-2">Mes documents</h1>
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 text-center">
          <p className="text-amber-800 font-medium">Aucune inscription active</p>
          <p className="text-sm text-amber-700 mt-1">
            Postulez à une offre et attendez la validation pour déposer vos documents
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl">
      <h1 className="text-xl font-bold text-gray-900 mb-1">Mes documents</h1>
      <p className="text-gray-400 text-sm mb-6">
        Inscription : {tb.inscription?.offre?.titre}
      </p>

      {docsLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="space-y-3">
          {TYPES.map((type) => {
            const doc = documents.find((d) => d.type_code === type.code)
            const s = STATUTS[doc?.statut] ?? { label: 'Non déposé', color: 'gray' }
            return (
              <div key={type.code} className="bg-white rounded-xl border border-border p-4">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">{type.label}</span>
                      {type.obligatoire && (
                        <span className="text-xs text-danger">*</span>
                      )}
                      <Badge color={s.color}>{s.label}</Badge>
                    </div>
                    {doc?.commentaire && (
                      <p className="text-sm text-danger mt-1">{doc.commentaire}</p>
                    )}
                    {doc?.url_fichier && (
                      <a
                        href={doc.url_fichier}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline mt-1 inline-block"
                      >
                        Voir le fichier
                      </a>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="file"
                      ref={(el) => { fileRefs.current[type.code] = el }}
                      className="text-sm text-gray-500 max-w-[200px]"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    />
                    <Button
                      onClick={() => handleUpload(type.code)}
                      loading={deposer.isPending}
                      className="shrink-0"
                    >
                      Déposer
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
