import { useState } from 'react'
import { PlusCircle } from 'lucide-react'
import {
  useTableauBordEncadreur,
  usePresencesEncadreur,
  useResumePresencesEncadreur,
  useCreerPresenceEncadreur,
} from '../hooks/useEncadreur'
import Button from '@/components/common/Button'
import LoadingSpinner from '@/components/common/LoadingSpinner'

const STATUTS = [
  { value: 'present', label: 'Présent',  couleur: 'bg-success-50 text-success-700' },
  { value: 'absent',  label: 'Absent',   couleur: 'bg-danger-50 text-danger-700' },
  { value: 'retard',  label: 'Retard',   couleur: 'bg-warning-50 text-warning-700' },
]

function StatuBadge({ statut }) {
  const s = STATUTS.find((x) => x.value === statut) ?? { label: statut, couleur: 'bg-gray-100 text-gray-600' }
  return <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.couleur}`}>{s.label}</span>
}

const today = new Date().toISOString().split('T')[0]

export default function EncadreurPresences() {
  const { data: tb, isLoading: tbLoading } = useTableauBordEncadreur()
  const [inscriptionId, setInscriptionId]  = useState(null)
  const [ajoutOuvert, setAjoutOuvert]      = useState(false)
  const [form, setForm]                    = useState({ date: today, statut: 'present', remarque: '' })

  const stagiaires = tb?.stagiaires ?? []
  const inscription = stagiaires.find((s) => s.id === inscriptionId)

  const { data: presData, isLoading: presLoading } = usePresencesEncadreur(inscriptionId)
  const { data: resume }                           = useResumePresencesEncadreur(inscriptionId)
  const creerMutation                              = useCreerPresenceEncadreur()

  const presences = presData?.presences ?? []

  const handleSubmit = (e) => {
    e.preventDefault()
    creerMutation.mutate(
      { inscription_id: inscriptionId, ...form },
      { onSuccess: () => { setAjoutOuvert(false); setForm({ date: today, statut: 'present', remarque: '' }) } }
    )
  }

  if (tbLoading) return <LoadingSpinner />

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900 mb-1">Présences</h1>
      <p className="text-gray-400 text-sm mb-6">Suivi des présences de vos stagiaires</p>

      {/* Sélecteur stagiaire */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 mb-5">
        <label className="block text-xs font-medium text-gray-500 mb-1.5">Sélectionner un stagiaire</label>
        <select
          value={inscriptionId ?? ''}
          onChange={(e) => { setInscriptionId(e.target.value || null); setAjoutOuvert(false) }}
          className="w-full sm:w-80 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
        >
          <option value="">— Choisir un stagiaire —</option>
          {stagiaires.map((s) => (
            <option key={s.id} value={s.id}>
              {s.stagiaire?.nom_complet ?? `${s.stagiaire?.prenom} ${s.stagiaire?.nom}`}
            </option>
          ))}
        </select>
      </div>

      {inscriptionId && (
        <>
          {/* Résumé */}
          {resume && (
            <div className="grid grid-cols-3 gap-4 mb-5">
              {[
                { label: 'Jours présent',   valeur: resume.jours_present ?? 0,    couleur: 'text-success' },
                { label: 'Jours absent',    valeur: resume.jours_absent ?? 0,     couleur: 'text-danger' },
                { label: 'Taux de présence',valeur: `${Math.round(resume.taux_presence ?? 0)}%`, couleur: 'text-primary' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4 text-center">
                  <p className={`text-2xl font-bold ${stat.couleur}`}>{stat.valeur}</p>
                  <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Formulaire d'ajout */}
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden mb-5">
            <div className="flex items-center justify-between p-4 border-b bg-gray-50">
              <h3 className="font-medium text-gray-900 text-sm">
                Présences — {inscription?.stagiaire?.prenom}
              </h3>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setAjoutOuvert((v) => !v)}
                icon={<PlusCircle size={14} />}
              >
                {ajoutOuvert ? 'Annuler' : 'Enregistrer'}
              </Button>
            </div>

            {ajoutOuvert && (
              <form onSubmit={handleSubmit} className="p-4 border-b bg-primary-50/30">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Date</label>
                    <input
                      type="date"
                      value={form.date}
                      max={today}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      required
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Statut</label>
                    <select
                      value={form.statut}
                      onChange={(e) => setForm({ ...form, statut: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
                    >
                      {STATUTS.map((s) => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Remarque</label>
                    <input
                      type="text"
                      value={form.remarque}
                      onChange={(e) => setForm({ ...form, remarque: e.target.value })}
                      placeholder="Optionnel"
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
                    />
                  </div>
                </div>
                <div className="mt-3 flex justify-end">
                  <Button type="submit" variant="primary" size="sm" loading={creerMutation.isPending}>
                    Enregistrer
                  </Button>
                </div>
              </form>
            )}

            {/* Tableau */}
            {presLoading ? (
              <div className="p-6 flex justify-center"><LoadingSpinner /></div>
            ) : presences.length === 0 ? (
              <p className="text-center text-gray-400 text-sm py-10">Aucune présence enregistrée</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                      <th className="px-4 py-2.5 text-left">Date</th>
                      <th className="px-4 py-2.5 text-left">Statut</th>
                      <th className="px-4 py-2.5 text-left">Remarque</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {presences.map((p) => (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">
                          {new Date(p.date).toLocaleDateString('fr-FR')}
                        </td>
                        <td className="px-4 py-3">
                          <StatuBadge statut={p.statut} />
                        </td>
                        <td className="px-4 py-3 text-gray-400">{p.remarque ?? '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      {!inscriptionId && stagiaires.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center text-gray-400 text-sm">
          Sélectionnez un stagiaire pour voir ses présences
        </div>
      )}
    </div>
  )
}
