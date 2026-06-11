// admin/pages/GestionPaiements.jsx
import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Eye, Download } from 'lucide-react';
import { usePaiements } from '../hooks/useAdmin';
import Badge from '@/components/common/Badge'

const GestionPaiements = () => {
  const [page, setPage] = useState(1);
  const [statutFilter, setStatutFilter] = useState('');

  const { data, isLoading } = usePaiements({ page, statut: statutFilter });

  const getStatutBadge = (statut) => {
    const config = {
      en_attente: { label: 'En attente', color: 'yellow' },
      confirme: { label: 'Confirmé', color: 'green' },
      echoue: { label: 'Échoué', color: 'red' },
      rembourse: { label: 'Remboursé', color: 'gray' },
    };
    const c = config[statut] || { label: statut, color: 'gray' };
    return <Badge color={c.color}>{c.label}</Badge>;
  };

  const getModePaiementLabel = (mode) => {
    const config = {
      mtn_mobile_money: 'MTN Mobile Money',
      orange_money: 'Orange Money',
      carte_bancaire: 'Carte bancaire',
    };
    return config[mode] || mode;
  };

  const paiements = data?.paiements || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / 20);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestion des paiements</h1>
        <p className="text-gray-600 mt-1">Suivi des transactions financières</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <select
          value={statutFilter}
          onChange={(e) => setStatutFilter(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">Tous les statuts</option>
          <option value="en_attente">En attente</option>
          <option value="confirme">Confirmé</option>
          <option value="echoue">Échoué</option>
          <option value="rembourse">Remboursé</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Référence
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Montant
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Mode
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statut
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
            {paiements.map((paiement) => (
              <tr key={paiement.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {paiement.reference || '-'}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">
                    {paiement.montant.toLocaleString()} {paiement.devise}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {getModePaiementLabel(paiement.mode_paiement)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getStatutBadge(paiement.statut)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(paiement.initie_le).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex gap-2">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Eye size={18} />
                    </button>
                    {paiement.url_recu && (
                      <a
                        href={paiement.url_recu}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-gray-800"
                      >
                        <Download size={18} />
                      </a>
                    )}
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
    </div>
  );
};

export default GestionPaiements;