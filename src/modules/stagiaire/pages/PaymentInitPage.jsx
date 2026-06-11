import { useState } from 'react'
import {
  useTableauBord,
  useHistoriquePaiements,
  useInitierPaiement,
} from '../hooks/useStagiaire'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import Badge from '@/components/common/Badge'
import Button from '@/components/common/Button'

const MODES = [
  { value: 'mtn_mobile_money', label: 'MTN Mobile Money' },
  { value: 'orange_money',     label: 'Orange Money' },
  { value: 'carte_bancaire',   label: 'Carte bancaire' },
]

const STATUTS = {
  en_attente: { label: 'En attente', color: 'yellow' },
  confirme:   { label: 'Confirmé', color: 'green' },
  echoue:     { label: 'Échoué', color: 'red' },
  rembourse:  { label: 'Remboursé', color: 'gray' },
}

export default function PaymentInitPage() {
  const [montant, setMontant] = useState('50000')
  const [mode, setMode] = useState('mtn_mobile_money')

  const { data: tb, isLoading: tbLoading } = useTableauBord()
  const inscriptionId = tb?.inscription?.id
  const { data: historique, isLoading: histLoading } = useHistoriquePaiements(inscriptionId)
  const initier = useInitierPaiement()

  const paiements = historique?.paiements ?? []

  const handleInitier = () => {
    if (!inscriptionId) return
    initier.mutate({
      inscription_id: inscriptionId,
      montant: parseFloat(montant),
      mode_paiement: mode,
      devise: 'XAF',
    })
  }

  if (tbLoading) return <LoadingSpinner />

  if (!inscriptionId) {
    return (
      <div className="max-w-4xl">
        <h1 className="text-xl font-bold text-gray-900 mb-2">Paiement</h1>
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 text-center">
          <p className="text-amber-800">Aucune inscription active pour effectuer un paiement</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Paiement</h1>
        <p className="text-gray-400 text-sm mt-1">
          Stage : {tb.inscription?.offre?.titre}
        </p>
      </div>

      <div className="bg-white rounded-xl border border-border p-5 space-y-4">
        <h2 className="font-medium text-gray-900">Initier un paiement</h2>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Montant (FCFA)</label>
          <input
            type="number"
            min="0"
            value={montant}
            onChange={(e) => setMontant(e.target.value)}
            className="form-input"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mode de paiement</label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="form-input"
          >
            {MODES.map((m) => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>
        </div>
        <Button onClick={handleInitier} loading={initier.isPending}>
          Initier le paiement
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-border p-5">
        <h2 className="font-medium text-gray-900 mb-4">Historique</h2>
        {histLoading ? (
          <LoadingSpinner />
        ) : paiements.length === 0 ? (
          <p className="text-gray-500 text-sm">Aucun paiement enregistré</p>
        ) : (
          <div className="space-y-3">
            {paiements.map((p) => {
              const s = STATUTS[p.statut] ?? { label: p.statut, color: 'gray' }
              return (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="font-medium text-gray-900">
                      {p.montant?.toLocaleString()} {p.devise}
                    </p>
                    <p className="text-xs text-gray-500">
                      {p.reference} — {new Date(p.initie_le).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  <Badge color={s.color}>{s.label}</Badge>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
