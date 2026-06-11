import { useState } from 'react'
import {
  useTableauBordEncadreur,
  useEvaluationsEncadreur,
  useResumePresencesEncadreur,
  useConventionEncadreur,
  useRapportsEncadreur,
} from '../hooks/useEncadreur'
import Badge from '@/components/common/Badge'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { Download } from 'lucide-react'

const MOIS_LABELS = { 1: 'Mois 1', 2: 'Mois 2', 3: 'Mois 3' }

const NOTE_COLOR = (note) => {
  if (note >= 16) return 'text-success-700'
  if (note >= 12) return 'text-primary'
  if (note >= 10) return 'text-warning-700'
  return 'text-danger'
}

function RapportStagiaire({ inscriptionId }) {
  const { data: resume,  isLoading: r1 } = useResumePresencesEncadreur(inscriptionId)
  const { data: evData,  isLoading: r2 } = useEvaluationsEncadreur(inscriptionId)
  const { data: conv,    isLoading: r3 } = useConventionEncadreur(inscriptionId)
  const { data: rapports, isLoading: r4 } = useRapportsEncadreur(inscriptionId)

  const evaluations = evData?.evaluations ?? []
  const notesMoy = evaluations.length
    ? (evaluations.reduce((acc, e) => acc + (e.note_globale ?? 0), 0) / evaluations.length).toFixed(1)
    : null

  if (r1 || r2 || r3 || r4) return <div className="p-8 flex justify-center"><LoadingSpinner /></div>

  return (
    <div className="space-y-5 p-5">
      {/* Résumé présences */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Présences</h4>
        {!resume ? (
          <p className="text-sm text-gray-400">Aucune donnée de présence</p>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Présent',    val: resume.jours_present ?? 0,   c: 'text-success-700' },
              { label: 'Absent',     val: resume.jours_absent ?? 0,    c: 'text-danger' },
              { label: 'Taux',       val: `${Math.round(resume.taux_presence ?? 0)}%`, c: 'text-primary' },
            ].map((s) => (
              <div key={s.label} className="bg-gray-50 rounded-lg p-3 text-center">
                <p className={`text-xl font-bold ${s.c}`}>{s.val}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Évaluations */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Évaluations</h4>
          {notesMoy && (
            <span className={`text-sm font-bold ${NOTE_COLOR(parseFloat(notesMoy))}`}>
              Moyenne : {notesMoy}/20
            </span>
          )}
        </div>
        {evaluations.length === 0 ? (
          <p className="text-sm text-gray-400">Aucune évaluation</p>
        ) : (
          <div className="space-y-2">
            {evaluations.map((ev) => (
              <div key={ev.id} className="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2.5">
                <span className="text-xs font-medium text-gray-600 w-14 flex-shrink-0">
                  {MOIS_LABELS[ev.mois] ?? `Mois ${ev.mois}`}
                </span>
                <span className={`font-bold text-sm ${NOTE_COLOR(ev.note_globale)}`}>
                  {ev.note_globale}/20
                </span>
                {ev.commentaire && (
                  <span className="text-xs text-gray-400 truncate">{ev.commentaire}</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Convention */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Convention</h4>
        {!conv ? (
          <p className="text-sm text-gray-400">Convention non disponible</p>
        ) : (
          <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2.5">
            <span className="text-sm text-gray-700">{conv.numero_convention ?? 'N°—'}</span>
            <div className="flex items-center gap-3">
              <Badge color={conv.signee ? 'green' : 'yellow'}>
                {conv.signee ? 'Signée' : 'En attente'}
              </Badge>
              {conv.url_fichier && (
                <a href={conv.url_fichier} target="_blank" rel="noopener noreferrer"
                   className="text-primary hover:text-primary-700">
                  <Download size={14} />
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Documents rapport */}
      {rapports?.url_rapport && (
        <div>
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Rapport de stage</h4>
          <a
            href={rapports.url_rapport}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <Download size={14} /> Télécharger le rapport
          </a>
        </div>
      )}
    </div>
  )
}

export default function EncadreurRapports() {
  const { data: tb, isLoading } = useTableauBordEncadreur()
  const [inscriptionId, setInscriptionId] = useState(null)

  const stagiaires  = tb?.stagiaires ?? []
  const inscription = stagiaires.find((s) => s.id === inscriptionId)

  if (isLoading) return <LoadingSpinner />

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900 mb-1">Rapports</h1>
      <p className="text-gray-400 text-sm mb-6">Bilan par stagiaire : présences, évaluations et convention</p>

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

      {inscriptionId ? (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="p-4 border-b bg-gray-50">
            <p className="font-semibold text-gray-900 text-sm">
              {inscription?.stagiaire?.nom_complet ?? `${inscription?.stagiaire?.prenom} ${inscription?.stagiaire?.nom}`}
            </p>
            <p className="text-xs text-gray-400">{inscription?.offre?.titre}</p>
          </div>
          <RapportStagiaire inscriptionId={inscriptionId} />
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center text-gray-400 text-sm">
          Sélectionnez un stagiaire pour voir son bilan
        </div>
      )}
    </div>
  )
}
