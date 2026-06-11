import { useState } from 'react'
import { ChevronLeft, ChevronRight, CheckCircle, XCircle, Download } from 'lucide-react'
import {
  useInscriptions,
  useDocuments,
  useValiderDocument,
  useRejeterDocument,
} from '../hooks/useAdmin'
import Badge from '@/components/common/Badge'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'

const GestionDocuments = () => {
  const [page, setPage]                     = useState(1)
  const [selectedInscription, setSelectedInscription] = useState(null)
  const [refusModal, setRefusModal]         = useState(false)
  const [docARefuser, setDocARefuser]       = useState(null)
  const [motifRefus, setMotifRefus]         = useState('')

  const { data: inscriptionsData } = useInscriptions({ page, statut: 'validee' })
  const { data: documentsData }    = useDocuments(selectedInscription)
  const validerMutation            = useValiderDocument()
  const rejeterMutation            = useRejeterDocument()

  const handleRejeter = () => {
    rejeterMutation.mutate(
      { documentId: docARefuser, data: { commentaire: motifRefus } },
      {
        onSuccess: () => {
          setRefusModal(false)
          setMotifRefus('')
          setDocARefuser(null)
        },
      }
    )
  }

  const getStatutBadge = (statut) => {
    const config = {
      en_attente: { label: 'En attente', color: 'yellow' },
      valide: { label: 'Validé', color: 'green' },
      rejete: { label: 'Rejeté', color: 'red' },
    };
    const c = config[statut] || { label: statut, color: 'gray' };
    return <Badge color={c.color}>{c.label}</Badge>;
  };

  const getTypeLabel = (typeCode) => {
    const config = {
      cv: 'CV',
      lettre_motiv: 'Lettre de motivation',
      cni: 'CNI',
      releve_notes: 'Relevé de notes',
      convention: 'Convention',
      rapport_stage: 'Rapport de stage',
      attestation_fin: 'Attestation de fin',
    };
    return config[typeCode] || typeCode;
  };

  const inscriptions = inscriptionsData?.inscriptions || [];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestion des documents</h1>
        <p className="text-gray-600 mt-1">Validation des documents soumis par les stagiaires</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Liste des inscriptions */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-4 border-b bg-gray-50">
            <h3 className="font-semibold text-gray-900">Stagiaires avec documents</h3>
          </div>
          <div className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
            {inscriptions.map((inscription) => (
              <button
                key={inscription.id}
                onClick={() => setSelectedInscription(inscription.id)}
                className={`w-full text-left p-4 hover:bg-gray-50 transition-colors ${
                  selectedInscription === inscription.id ? 'bg-blue-50' : ''
                }`}
              >
                <div className="font-medium text-gray-900">
                  {inscription.stagiaire?.nom_complet}
                </div>
                <div className="text-sm text-gray-500">{inscription.offre?.titre}</div>
                <div className="text-xs text-gray-400 mt-1">
                  Soumis le {new Date(inscription.date_soumission).toLocaleDateString()}
                </div>
              </button>
            ))}
          </div>
          <div className="p-4 border-t">
            <div className="flex justify-between items-center">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="text-sm disabled:opacity-50"
              >
                Précédent
              </button>
              <span className="text-sm text-gray-500">Page {page}</span>
              <button
                onClick={() => setPage(page + 1)}
                className="text-sm disabled:opacity-50"
              >
                Suivant
              </button>
            </div>
          </div>
        </div>

        {/* Liste des documents */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm overflow-hidden">
          {selectedInscription ? (
            <>
              <div className="p-4 border-b bg-gray-50">
                <h3 className="font-semibold text-gray-900">Documents soumis</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {documentsData?.documents?.map((doc) => (
                  <div key={doc.id} className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-gray-900">
                            {getTypeLabel(doc.type_code)}
                          </h4>
                          {getStatutBadge(doc.statut)}
                        </div>
                        <div className="text-sm text-gray-500">
                          Taille : {(doc.taille_octets / 1024).toFixed(2)} Ko
                        </div>
                        {doc.commentaire && (
                          <div className="text-sm text-red-600 mt-2">
                            Motif : {doc.commentaire}
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <a
                          href={doc.url_fichier}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-gray-600 hover:text-blue-600 rounded-lg hover:bg-gray-100"
                        >
                          <Download size={18} />
                        </a>
                        {doc.statut === 'en_attente' && (
                          <>
                            <button
                              onClick={() => validerMutation.mutate(doc.id)}
                              className="p-2 text-green-600 hover:text-green-800 rounded-lg hover:bg-green-50"
                            >
                              <CheckCircle size={18} />
                            </button>
                            <button
                              onClick={() => {
                                setDocARefuser(doc.id)
                                setRefusModal(true)
                              }}
                              className="p-2 text-red-600 hover:text-red-800 rounded-lg hover:bg-red-50"
                            >
                              <XCircle size={18} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {(!documentsData?.documents || documentsData.documents.length === 0) && (
                  <div className="p-8 text-center text-gray-500">
                    Aucun document soumis pour ce stagiaire
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="p-8 text-center text-gray-500">
              Sélectionnez un stagiaire pour voir ses documents
            </div>
          )}
        </div>
      </div>
      {/* Modal motif de rejet */}
      <Modal
        isOpen={refusModal}
        onClose={() => { setRefusModal(false); setMotifRefus('') }}
        title="Motif du rejet"
      >
        <div className="space-y-4">
          <textarea
            value={motifRefus}
            onChange={(e) => setMotifRefus(e.target.value)}
            rows={3}
            placeholder="Expliquez pourquoi ce document est rejeté..."
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setRefusModal(false)}>
              Annuler
            </Button>
            <Button
              variant="danger"
              onClick={handleRejeter}
              loading={rejeterMutation.isPending}
              disabled={!motifRefus.trim()}
            >
              Rejeter
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default GestionDocuments