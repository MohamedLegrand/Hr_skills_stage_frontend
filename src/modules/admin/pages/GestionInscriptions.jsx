// admin/pages/GestionInscriptions.jsx
import React, { useState } from 'react';
import {
  Search,
  Filter,
  Eye,
  CheckCircle,
  XCircle,
  UserCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  useInscriptions,
  useValiderInscription,
  useRefuserInscription,
  useEncadreurs,
} from '../hooks/useAdmin';
import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import Badge from '@/components/common/Badge'

const GestionInscriptions = () => {
  const [page, setPage] = useState(1);
  const [statutFilter, setStatutFilter] = useState('');
  const [selectedInscription, setSelectedInscription] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [refusModalOpen, setRefusModalOpen] = useState(false);
  const [motifRefus, setMotifRefus] = useState('');
  const [encadreurId, setEncadreurId] = useState('');

  const { data, isLoading } = useInscriptions({ page, statut: statutFilter });
  const { data: encadreursData } = useEncadreurs();
  const validerMutation = useValiderInscription();
  const refuserMutation = useRefuserInscription();

  const handleValider = () => {
    if (!encadreurId) {
      alert('Veuillez sélectionner un encadreur');
      return;
    }
    validerMutation.mutate(
      { id: selectedInscription.id, data: { encadreur_id: encadreurId } },
      {
        onSuccess: () => {
          setModalOpen(false);
          setEncadreurId('');
        },
      }
    );
  };

  const handleRefuser = () => {
    refuserMutation.mutate(
      { id: selectedInscription.id, data: { motif_refus: motifRefus } },
      {
        onSuccess: () => {
          setRefusModalOpen(false);
          setMotifRefus('');
        },
      }
    );
  };

  const getStatutBadge = (statut) => {
    const config = {
      en_attente: { label: 'En attente', color: 'yellow' },
      validee: { label: 'Validée', color: 'green' },
      refusee: { label: 'Refusée', color: 'red' },
      en_cours: { label: 'En cours', color: 'blue' },
      terminee: { label: 'Terminée', color: 'gray' },
    };
    const c = config[statut] || { label: statut, color: 'gray' };
    return <Badge color={c.color}>{c.label}</Badge>;
  };

  const inscriptions = data?.inscriptions || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / 20);

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Gestion des inscriptions</h1>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-400" />
          <select
            value={statutFilter}
            onChange={(e) => setStatutFilter(e.target.value)}
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tous les statuts</option>
            <option value="en_attente">En attente</option>
            <option value="validee">Validée</option>
            <option value="refusee">Refusée</option>
            <option value="en_cours">En cours</option>
            <option value="terminee">Terminée</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stagiaire
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Offre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date soumission
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statut
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {inscriptions.map((inscription) => (
              <tr key={inscription.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {inscription.stagiaire?.nom_complet || '-'}
                  </div>
                  <div className="text-sm text-gray-500">
                    {inscription.stagiaire?.courriel}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{inscription.offre?.titre}</div>
                  <div className="text-sm text-gray-500">{inscription.offre?.domaine}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(inscription.date_soumission).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getStatutBadge(inscription.statut)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setSelectedInscription(inscription);
                        setModalOpen(true);
                      }}
                      className="text-blue-600 hover:text-blue-800"
                      disabled={inscription.statut !== 'en_attente'}
                    >
                      <CheckCircle size={18} />
                    </button>
                    <button
                      onClick={() => {
                        setSelectedInscription(inscription);
                        setRefusModalOpen(true);
                      }}
                      className="text-red-600 hover:text-red-800"
                      disabled={inscription.statut !== 'en_attente'}
                    >
                      <XCircle size={18} />
                    </button>
                    <button className="text-gray-600 hover:text-gray-800">
                      <Eye size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="px-6 py-4 border-t flex justify-between items-center">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="flex items-center gap-2 px-3 py-1 rounded disabled:opacity-50"
          >
            <ChevronLeft size={16} /> Précédent
          </button>
          <span>
            Page {page} sur {totalPages || 1}
          </span>
          <button
            onClick={() => setPage(page + 1)}
            disabled={page >= totalPages}
            className="flex items-center gap-2 px-3 py-1 rounded disabled:opacity-50"
          >
            Suivant <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Modal validation */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Valider l'inscription"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Assigner un encadreur
            </label>
            <select
              value={encadreurId}
              onChange={(e) => setEncadreurId(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
              required
            >
              <option value="">Sélectionner un encadreur</option>
              {(encadreursData ?? []).map((enc) => (
                <option key={enc.id} value={enc.id}>
                  {enc.nom_complet ?? `${enc.prenom} ${enc.nom}`} - {enc.courriel}
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleValider} loading={validerMutation.isPending}>
              Valider
            </Button>
          </div>
        </div>
      </Modal>

      {/* Modal refus */}
      <Modal
        isOpen={refusModalOpen}
        onClose={() => setRefusModalOpen(false)}
        title="Refuser l'inscription"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Motif du refus
            </label>
            <textarea
              value={motifRefus}
              onChange={(e) => setMotifRefus(e.target.value)}
              rows={3}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Expliquez la raison du refus..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setRefusModalOpen(false)}>
              Annuler
            </Button>
            <Button variant="danger" onClick={handleRefuser} loading={refuserMutation.isPending}>
              Refuser
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default GestionInscriptions;