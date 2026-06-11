// admin/pages/GestionOffres.jsx
import React, { useState } from 'react';
import {
  Plus,
  Edit,
  Archive,
  Eye,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';
import {
  useOffres,
  useCreerOffre,
  useModifierOffre,
  useArchiverOffre,
} from '../hooks/useAdmin';
import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import Badge from '@/components/common/Badge'

const GestionOffres = () => {
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingOffre, setEditingOffre] = useState(null);
  const [formData, setFormData] = useState({
    titre: '',
    domaine: '',
    description: '',
    date_debut: '',
    date_fin: '',
    places_dispo: 1,
  });

  const { data, isLoading } = useOffres({ page });
  const creerMutation = useCreerOffre();
  const modifierMutation = useModifierOffre();
  const archiverMutation = useArchiverOffre();

  const handleSubmit = () => {
    if (editingOffre) {
      modifierMutation.mutate(
        { id: editingOffre.id, data: formData },
        {
          onSuccess: () => {
            setModalOpen(false);
            resetForm();
          },
        }
      );
    } else {
      creerMutation.mutate(formData, {
        onSuccess: () => {
          setModalOpen(false);
          resetForm();
        },
      });
    }
  };

  const resetForm = () => {
    setEditingOffre(null);
    setFormData({
      titre: '',
      domaine: '',
      description: '',
      date_debut: '',
      date_fin: '',
      places_dispo: 1,
    });
  };

  const handleEdit = (offre) => {
    setEditingOffre(offre);
    setFormData({
      titre: offre.titre,
      domaine: offre.domaine,
      description: offre.description,
      date_debut: offre.date_debut,
      date_fin: offre.date_fin,
      places_dispo: offre.places_dispo,
    });
    setModalOpen(true);
  };

  const getStatutBadge = (statut) => {
    const config = {
      ouvert: { label: 'Ouvert', color: 'green' },
      complet: { label: 'Complet', color: 'red' },
      archive: { label: 'Archivé', color: 'gray' },
    };
    const c = config[statut] || { label: statut, color: 'gray' };
    return <Badge color={c.color}>{c.label}</Badge>;
  };

  const offres = data?.offres || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / 20);

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Offres de stage</h1>
        <Button onClick={() => setModalOpen(true)}>
          <Plus size={16} className="mr-2" /> Nouvelle offre
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Titre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Domaine
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Période
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Places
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
            {offres.map((offre) => (
              <tr key={offre.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{offre.titre}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {offre.domaine}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {offre.date_debut} → {offre.date_fin}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {offre.places_dispo}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getStatutBadge(offre.statut)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(offre)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Edit size={18} />
                    </button>
                    {offre.statut !== 'archive' && (
                      <button
                        onClick={() => archiverMutation.mutate(offre.id)}
                        className="text-gray-600 hover:text-gray-800"
                      >
                        <Archive size={18} />
                      </button>
                    )}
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

      {/* Modal formulaire offre */}
      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          resetForm();
        }}
        title={editingOffre ? 'Modifier l\'offre' : 'Nouvelle offre'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Titre
            </label>
            <input
              type="text"
              value={formData.titre}
              onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Domaine
            </label>
            <input
              type="text"
              value={formData.domaine}
              onChange={(e) => setFormData({ ...formData, domaine: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date début
              </label>
              <input
                type="date"
                value={formData.date_debut}
                onChange={(e) => setFormData({ ...formData, date_debut: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date fin
              </label>
              <input
                type="date"
                value={formData.date_fin}
                onChange={(e) => setFormData({ ...formData, date_fin: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Places disponibles
            </label>
            <input
              type="number"
              min="1"
              value={formData.places_dispo}
              onChange={(e) => setFormData({ ...formData, places_dispo: parseInt(e.target.value) })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleSubmit}
              loading={creerMutation.isPending || modifierMutation.isPending}
            >
              {editingOffre ? 'Modifier' : 'Créer'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default GestionOffres;