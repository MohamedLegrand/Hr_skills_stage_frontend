// admin/pages/JournalAudit.jsx
import React, { useState } from 'react';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  Calendar,
} from 'lucide-react';
import { useJournalAudit, useStatsActions } from '../hooks/useAdmin';
import Badge from '@/components/common/Badge'

const JournalAudit = () => {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    action: '',
    table_cible: '',
    date_debut: '',
    date_fin: '',
  });

  const { data, isLoading } = useJournalAudit({ page, ...filters });
  const { data: statsActions } = useStatsActions();

  const getActionBadge = (action) => {
    const config = {
      CREATE: { label: 'Création', color: 'green' },
      UPDATE: { label: 'Modification', color: 'blue' },
      DELETE: { label: 'Suppression', color: 'red' },
      LOGIN: { label: 'Connexion', color: 'purple' },
      LOGOUT: { label: 'Déconnexion', color: 'gray' },
      VALIDATE: { label: 'Validation', color: 'emerald' },
      REJECT: { label: 'Rejet', color: 'orange' },
    };
    const c = config[action] || { label: action, color: 'gray' };
    return <Badge color={c.color}>{c.label}</Badge>;
  };

  const journaux = data?.journaux || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / 50);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Journal d'audit</h1>
        <p className="text-gray-600 mt-1">
          Traçabilité de toutes les actions effectuées sur la plateforme
        </p>
      </div>

      {/* Stats */}
      {statsActions && (
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            Répartition des actions (30 derniers jours)
          </h3>
          <div className="flex flex-wrap gap-3">
            {Object.entries(Array.isArray(statsActions) ? {} : statsActions).map(([action, count]) => (
              <div key={action} className="flex items-center gap-2">
                {getActionBadge(action)}
                <span className="text-sm text-gray-600">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Action
            </label>
            <select
              value={filters.action}
              onChange={(e) => setFilters({ ...filters, action: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option value="">Toutes</option>
              <option value="CREATE">Création</option>
              <option value="UPDATE">Modification</option>
              <option value="DELETE">Suppression</option>
              <option value="LOGIN">Connexion</option>
              <option value="LOGOUT">Déconnexion</option>
              <option value="VALIDATE">Validation</option>
              <option value="REJECT">Rejet</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Table cible
            </label>
            <input
              type="text"
              value={filters.table_cible}
              onChange={(e) => setFilters({ ...filters, table_cible: e.target.value })}
              placeholder="utilisateurs, offres, etc."
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date début
            </label>
            <input
              type="date"
              value={filters.date_debut}
              onChange={(e) => setFilters({ ...filters, date_debut: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date fin
            </label>
            <input
              type="date"
              value={filters.date_fin}
              onChange={(e) => setFilters({ ...filters, date_fin: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
        </div>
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
                Action
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Table cible
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                IP
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {journaux.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{log.utilisateur_id || 'Système'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getActionBadge(log.action)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {log.table_cible}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {log.adresse_ip || '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(log.effectue_le).toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <button className="text-blue-600 hover:text-blue-800">
                    <Eye size={18} />
                  </button>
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
    </div>
  );
};

export default JournalAudit;