import { useState } from 'react'
import { PlusCircle, Pencil } from 'lucide-react'
import {
  useTableauBordEncadreur,
  useEvaluationsEncadreur,
  useCreerEvaluation,
  useModifierEvaluation,
} from '../hooks/useEncadreur'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import LoadingSpinner from '@/components/common/LoadingSpinner'

const MOIS_LABELS = { 1: 'Mois 1', 2: 'Mois 2', 3: 'Mois 3' }

const NOTE_COLOR = (note) => {
  if (note >= 16) return 'text-success-700'
  if (note >= 12) return 'text-primary'
  if (note >= 10) return 'text-warning-700'
  return 'text-danger'
}

const EMPTY_FORM = { mois: 1, note_globale: '', commentaire: '' }

function FormulaireEvaluation({ inscriptionId, initial, onClose, isPending }) {
  const [form, setForm] = useState(initial ?? EMPTY_FORM)
  const creer  = useCreerEvaluation()
  const modifier = useModifierEvaluation()

  const isEdit = !!initial?.id

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      mois: Number(form.mois),
      note_globale: Number(form.note_globale),
    }
    if (isEdit) {
      modifier.mutate(
        { id: initial.id, data: payload },
        { onSuccess: onClose }
      )
    } else {
      creer.mutate(
        { inscription_id: inscriptionId, ...payload },
        { onSuccess: onClose }
      )
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Mois</label>
        <select
          value={form.mois}
          onChange={(e) => setForm({ ...form, mois: e.target.value })}
          disabled={isEdit}
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200 disabled:bg-gray-50"
        >
          {[1, 2, 3].map((m) => (
            <option key={m} value={m}>{MOIS_LABELS[m]}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">
          Note globale <span className="text-gray-400 font-normal">(0–20)</span>
        </label>
        <input
          type="number"
          min={0}
          max={20}
          step={0.5}
          value={form.note_globale}
          onChange={(e) => setForm({ ...form, note_globale: e.target.value })}
          required
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Commentaire</label>
        <textarea
          value={form.commentaire}
          onChange={(e) => setForm({ ...form, commentaire: e.target.value })}
          rows={3}
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200 resize-none"
        />
      </div>
      <div className="flex justify-end gap-3 pt-1">
        <Button variant="outline" onClick={onClose} type="button">Annuler</Button>
        <Button variant="primary" type="submit" loading={creer.isPending || modifier.isPending}>
          {isEdit ? 'Modifier' : 'Créer'}
        </Button>
      </div>
    </form>
  )
}

export default function EncadreurEvaluations() {
  const { data: tb, isLoading: tbLoading } = useTableauBordEncadreur()
  const [inscriptionId, setInscriptionId] = useState(null)
  const [modal, setModal]                 = useState(null) // null | 'creer' | { id, ... }

  const stagiaires  = tb?.stagiaires ?? []
  const inscription = stagiaires.find((s) => s.id === inscriptionId)

  const { data: evData, isLoading: evLoading } = useEvaluationsEncadreur(inscriptionId)
  const evaluations = evData?.evaluations ?? []

  const moisDejaEvalues = new Set(evaluations.map((e) => e.mois))
  const moisDisponibles = [1, 2, 3].filter((m) => !moisDejaEvalues.has(m))

  if (tbLoading) return <LoadingSpinner />

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900 mb-1">Évaluations</h1>
      <p className="text-gray-400 text-sm mb-6">Gérez les évaluations mensuelles de vos stagiaires</p>

      {/* Sélecteur */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 mb-5">
        <label className="block text-xs font-medium text-gray-500 mb-1.5">Sélectionner un stagiaire</label>
        <select
          value={inscriptionId ?? ''}
          onChange={(e) => setInscriptionId(e.target.value || null)}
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
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b bg-gray-50">
            <h3 className="font-medium text-gray-900 text-sm">
              Évaluations — {inscription?.stagiaire?.prenom}
            </h3>
            {moisDisponibles.length > 0 && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setModal('creer')}
                icon={<PlusCircle size={14} />}
              >
                Nouvelle évaluation
              </Button>
            )}
          </div>

          {evLoading ? (
            <div className="p-6 flex justify-center"><LoadingSpinner /></div>
          ) : evaluations.length === 0 ? (
            <p className="text-center text-gray-400 text-sm py-10">Aucune évaluation pour ce stagiaire</p>
          ) : (
            <div className="divide-y divide-gray-50">
              {evaluations.map((ev) => (
                <div key={ev.id} className="flex items-start gap-4 p-4">
                  <div className="w-14 h-14 rounded-xl bg-primary-50 flex flex-col items-center justify-center flex-shrink-0">
                    <span className={`text-xl font-bold leading-none ${NOTE_COLOR(ev.note_globale)}`}>
                      {ev.note_globale}
                    </span>
                    <span className="text-xs text-gray-400">/20</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-gray-900 text-sm">
                        {MOIS_LABELS[ev.mois] ?? `Mois ${ev.mois}`}
                      </p>
                      <button
                        onClick={() => setModal(ev)}
                        className="p-1.5 text-gray-400 hover:text-primary rounded-lg hover:bg-gray-100"
                      >
                        <Pencil size={14} />
                      </button>
                    </div>
                    {ev.commentaire && (
                      <p className="text-sm text-gray-500 mt-1 leading-relaxed">{ev.commentaire}</p>
                    )}
                    {ev.cree_le && (
                      <p className="text-xs text-gray-300 mt-1">
                        {new Date(ev.cree_le).toLocaleDateString('fr-FR')}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {!inscriptionId && stagiaires.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center text-gray-400 text-sm">
          Sélectionnez un stagiaire pour voir ses évaluations
        </div>
      )}

      {/* Modal créer */}
      <Modal
        isOpen={modal === 'creer'}
        onClose={() => setModal(null)}
        title="Nouvelle évaluation"
      >
        <FormulaireEvaluation
          inscriptionId={inscriptionId}
          initial={{ ...EMPTY_FORM, mois: moisDisponibles[0] ?? 1 }}
          onClose={() => setModal(null)}
        />
      </Modal>

      {/* Modal modifier */}
      <Modal
        isOpen={modal !== null && modal !== 'creer'}
        onClose={() => setModal(null)}
        title="Modifier l'évaluation"
      >
        {modal && modal !== 'creer' && (
          <FormulaireEvaluation
            inscriptionId={inscriptionId}
            initial={modal}
            onClose={() => setModal(null)}
          />
        )}
      </Modal>
    </div>
  )
}
