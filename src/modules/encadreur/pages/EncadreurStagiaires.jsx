import { useState } from 'react'
import { Download, CheckCircle, XCircle, FileText, CreditCard } from 'lucide-react'
import {
  useTableauBordEncadreur,
  useDocumentsEncadreur,
  useValiderDocumentEncadreur,
  useRejeterDocumentEncadreur,
  usePaiementsByInscriptionEncadreur,
  useConventionEncadreur,
} from '../hooks/useEncadreur'
import Badge from '@/components/common/Badge'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import LoadingSpinner from '@/components/common/LoadingSpinner'

const STATUT_DOC = {
  en_attente: { label: 'En attente', color: 'yellow' },
  valide:     { label: 'Validé',     color: 'green' },
  rejete:     { label: 'Rejeté',     color: 'red' },
}

const STATUT_PAI = {
  en_attente: { label: 'En attente', color: 'yellow' },
  confirme:   { label: 'Confirmé',   color: 'green' },
  echoue:     { label: 'Échoué',     color: 'red' },
}

function OngletDocuments({ inscriptionId }) {
  const { data, isLoading }    = useDocumentsEncadreur(inscriptionId)
  const validerMutation        = useValiderDocumentEncadreur()
  const rejeterMutation        = useRejeterDocumentEncadreur()
  const [refusModal, setRefusModal] = useState(false)
  const [docId, setDocId]           = useState(null)
  const [motif, setMotif]           = useState('')

  const docs = data?.documents ?? []

  if (isLoading) return <div className="p-6 flex justify-center"><LoadingSpinner /></div>

  const handleRejeter = () => {
    rejeterMutation.mutate(
      { documentId: docId, data: { commentaire: motif } },
      { onSuccess: () => { setRefusModal(false); setMotif(''); setDocId(null) } }
    )
  }

  return (
    <div>
      {docs.length === 0 ? (
        <p className="text-center text-gray-400 text-sm py-8">Aucun document soumis</p>
      ) : (
        <div className="divide-y divide-gray-50">
          {docs.map((doc) => {
            const s = STATUT_DOC[doc.statut] ?? { label: doc.statut, color: 'gray' }
            return (
              <div key={doc.id} className="flex items-center gap-3 py-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{doc.type_code}</p>
                  {doc.commentaire && (
                    <p className="text-xs text-danger mt-0.5">{doc.commentaire}</p>
                  )}
                </div>
                <Badge color={s.color}>{s.label}</Badge>
                <div className="flex items-center gap-1.5">
                  {doc.url_fichier && (
                    <a href={doc.url_fichier} target="_blank" rel="noopener noreferrer"
                       className="p-1.5 text-gray-400 hover:text-primary rounded-lg hover:bg-gray-100">
                      <Download size={15} />
                    </a>
                  )}
                  {doc.statut === 'en_attente' && (
                    <>
                      <button onClick={() => validerMutation.mutate(doc.id)}
                              className="p-1.5 text-success hover:bg-success-50 rounded-lg">
                        <CheckCircle size={15} />
                      </button>
                      <button onClick={() => { setDocId(doc.id); setRefusModal(true) }}
                              className="p-1.5 text-danger hover:bg-danger-50 rounded-lg">
                        <XCircle size={15} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Modal isOpen={refusModal} onClose={() => setRefusModal(false)} title="Motif du rejet">
        <div className="space-y-3">
          <textarea
            value={motif}
            onChange={(e) => setMotif(e.target.value)}
            rows={3}
            placeholder="Expliquez le motif..."
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setRefusModal(false)}>Annuler</Button>
            <Button variant="danger" onClick={handleRejeter} loading={rejeterMutation.isPending}
                    disabled={!motif.trim()}>
              Rejeter
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

function OngletPaiements({ inscriptionId }) {
  const { data, isLoading } = usePaiementsByInscriptionEncadreur(inscriptionId)
  const paiements = data?.paiements ?? []

  if (isLoading) return <div className="p-6 flex justify-center"><LoadingSpinner /></div>

  return paiements.length === 0 ? (
    <p className="text-center text-gray-400 text-sm py-8">Aucun paiement enregistré</p>
  ) : (
    <div className="divide-y divide-gray-50">
      {paiements.map((p) => {
        const s = STATUT_PAI[p.statut] ?? { label: p.statut, color: 'gray' }
        return (
          <div key={p.id} className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-gray-900">
                {p.montant?.toLocaleString()} {p.devise}
              </p>
              <p className="text-xs text-gray-400">{p.reference} — {new Date(p.initie_le).toLocaleDateString('fr-FR')}</p>
            </div>
            <Badge color={s.color}>{s.label}</Badge>
          </div>
        )
      })}
    </div>
  )
}

function OngletConvention({ inscriptionId }) {
  const { data, isLoading, isError } = useConventionEncadreur(inscriptionId)

  if (isLoading) return <div className="p-6 flex justify-center"><LoadingSpinner /></div>
  if (isError || !data) return (
    <p className="text-center text-gray-400 text-sm py-8">Convention non disponible</p>
  )

  return (
    <div className="space-y-3 py-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Numéro</span>
        <span className="font-medium">{data.numero_convention ?? '—'}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Statut</span>
        <Badge color={data.signee ? 'green' : 'yellow'}>
          {data.signee ? 'Signée' : 'En attente'}
        </Badge>
      </div>
      {data.url_fichier && (
        <a href={data.url_fichier} target="_blank" rel="noopener noreferrer"
           className="inline-flex items-center gap-2 text-sm text-primary hover:underline mt-2">
          <Download size={14} /> Télécharger la convention
        </a>
      )}
    </div>
  )
}

const ONGLETS = [
  { id: 'documents',  label: 'Documents',  icon: FileText },
  { id: 'paiements',  label: 'Paiements',  icon: CreditCard },
  { id: 'convention', label: 'Convention', icon: FileText },
]

export default function EncadreurStagiaires() {
  const { data: tb, isLoading } = useTableauBordEncadreur()
  const [selectedId, setSelectedId]  = useState(null)
  const [onglet, setOnglet]          = useState('documents')

  const stagiaires = tb?.stagiaires ?? []
  const selected   = stagiaires.find((s) => s.id === selectedId)

  if (isLoading) return <LoadingSpinner />

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900 mb-1">Mes stagiaires</h1>
      <p className="text-gray-400 text-sm mb-6">
        {stagiaires.length} stagiaire(s) sous votre encadrement
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Liste */}
        <div className="lg:col-span-1 bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="p-4 border-b bg-gray-50">
            <h3 className="font-medium text-gray-900 text-sm">Stagiaires</h3>
          </div>
          {stagiaires.length === 0 ? (
            <p className="p-6 text-center text-gray-400 text-sm">Aucun stagiaire assigné</p>
          ) : (
            <div className="divide-y divide-gray-50">
              {stagiaires.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSelectedId(s.id); setOnglet('documents') }}
                  className={`w-full text-left p-4 hover:bg-gray-50 transition-colors ${
                    selectedId === s.id ? 'bg-primary-50 border-l-2 border-primary' : ''
                  }`}
                >
                  <p className="font-medium text-gray-900 text-sm">
                    {s.stagiaire?.nom_complet ?? `${s.stagiaire?.prenom} ${s.stagiaire?.nom}`}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{s.offre?.titre}</p>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Détail */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 overflow-hidden">
          {!selected ? (
            <div className="p-12 text-center text-gray-400 text-sm">
              Sélectionnez un stagiaire
            </div>
          ) : (
            <>
              <div className="p-4 border-b bg-gray-50">
                <p className="font-semibold text-gray-900">
                  {selected.stagiaire?.nom_complet ?? `${selected.stagiaire?.prenom} ${selected.stagiaire?.nom}`}
                </p>
                <p className="text-xs text-gray-500">{selected.offre?.titre}</p>
              </div>

              {/* Onglets */}
              <div className="flex border-b">
                {ONGLETS.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setOnglet(o.id)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 text-sm border-b-2 transition-colors ${
                      onglet === o.id
                        ? 'border-primary text-primary font-medium'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <o.icon size={14} />
                    {o.label}
                  </button>
                ))}
              </div>

              <div className="p-4">
                {onglet === 'documents'  && <OngletDocuments  inscriptionId={selected.id} />}
                {onglet === 'paiements'  && <OngletPaiements  inscriptionId={selected.id} />}
                {onglet === 'convention' && <OngletConvention inscriptionId={selected.id} />}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
