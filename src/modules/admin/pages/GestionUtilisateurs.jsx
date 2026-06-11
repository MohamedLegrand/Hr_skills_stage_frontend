// admin/pages/GestionUtilisateurs.jsx
import React, { useState } from 'react';
import {
  Plus,
  Edit,
  UserX,
  UserCheck,
  Search,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  useUtilisateurs,
  useCreerUtilisateur,
  useDesactiverUtilisateur,
  useActiverUtilisateur,
  useStatsRoles,
} from '../hooks/useAdmin';
import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import Badge from '@/components/common/Badge'

const GestionUtilisateurs = () => {
  const [page, setPage] = useState(1);
  const [roleFilter, setRoleFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    courriel: '',
    telephone: '',
    mot_de_passe: '',
    confirmation_mdp: '',
    role: 'stagiaire',
  });

  const { data, isLoading } = useUtilisateurs({ page, role: roleFilter });
  const { data: statsRoles } = useStatsRoles();
  const creerMutation = useCreerUtilisateur();
  const desactiverMutation = useDesactiverUtilisateur();
  const activerMutation = useActiverUtilisateur();

  const handleSubmit = () => {
    if (formData.mot_de_passe !== formData.confirmation_mdp) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    creerMutation.mutate(formData, {
      onSuccess: () => {
        setModalOpen(false);
        setFormData({
          nom: '',
          prenom: '',
          courriel: '',
          telephone: '',
          mot_de_passe: '',
          confirmation_mdp: '',
          role: 'stagiaire',
        });
      },
    });
  };

  const getRoleBadge = (role) => {
    const config = {
      admin: { label: 'Admin', color: 'purple' },
      encadreur: { label: 'Encadreur', color: 'blue' },
      stagiaire: { label: 'Stagiaire', color: 'green' },
    };
    const c = config[role] || { label: role, color: 'gray' };
    return <Badge color={c.color}>{c.label}</Badge>;
  };

  const utilisateurs = data?.utilisateurs || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / 20);

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Utilisateurs</h1>
        <Button onClick={() => setModalOpen(true)}>
          <Plus size={16} className="mr-2" /> Nouvel utilisateur
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">
            {statsRoles?.data?.admin || 0}
          </div>
          <div className="text-sm text-gray-600">Administrateurs</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4 text-center">
          <div className="text-2xl font-bold text-green-600">
            {statsRoles?.data?.encadreur || 0}
          </div>
          <div className="text-sm text-gray-600">Encadreurs</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">
            {statsRoles?.data?.stagiaire || 0}
          </div>
          <div className="text-sm text-gray-600">Stagiaires</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">Tous les rôles</option>
          <option value="admin">Administrateur</option>
          <option value="encadreur">Encadreur</option>
          <option value="stagiaire">Stagiaire</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Utilisateur
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rôle
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statut
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Dernière connexion
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {utilisateurs.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {user.nom_complet}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {user.courriel}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getRoleBadge(user.role)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge color={user.est_actif ? 'green' : 'red'}>
                    {user.est_actif ? 'Actif' : 'Inactif'}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {user.derniere_connexion
                    ? new Date(user.derniere_connexion).toLocaleDateString()
                    : 'Jamais'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex gap-2">
                    {user.est_actif ? (
                      <button
                        onClick={() => desactiverMutation.mutate(user.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <UserX size={18} />
                      </button>
                    ) : (
                      <button
                        onClick={() => activerMutation.mutate(user.id)}
                        className="text-green-600 hover:text-green-800"
                      >
                        <UserCheck size={18} />
                      </button>
                    )}
                    <button className="text-blue-600 hover:text-blue-800">
                      <Edit size={18} />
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

      {/* Modal création utilisateur */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Créer un utilisateur"
      >
        <div className="space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
              <input
                type="text"
                value={formData.nom}
                onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
              <input
                type="text"
                value={formData.prenom}
                onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={formData.courriel}
              onChange={(e) => setFormData({ ...formData, courriel: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
            <input
              type="tel"
              value={formData.telephone}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rôle</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option value="stagiaire">Stagiaire</option>
              <option value="encadreur">Encadreur</option>
              <option value="admin">Administrateur</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mot de passe
            </label>
            <input
              type="password"
              value={formData.mot_de_passe}
              onChange={(e) => setFormData({ ...formData, mot_de_passe: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirmation mot de passe
            </label>
            <input
              type="password"
              value={formData.confirmation_mdp}
              onChange={(e) => setFormData({ ...formData, confirmation_mdp: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleSubmit} loading={creerMutation.isPending}>
              Créer
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default GestionUtilisateurs;