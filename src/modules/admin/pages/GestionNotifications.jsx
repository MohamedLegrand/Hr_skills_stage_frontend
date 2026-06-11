import { useState } from 'react'
import { Bell, Send, CheckCheck, Filter } from 'lucide-react'
import {
  useNotificationsAdmin,
  useLireNotification,
  useToutLire,
  useEnvoyerGroupe,
} from '../hooks/useAdmin'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import LoadingSpinner from '@/components/common/LoadingSpinner'

const ROLES = [
  { value: 'tous',       label: 'Tous les utilisateurs' },
  { value: 'stagiaire',  label: 'Stagiaires uniquement' },
  { value: 'encadreur',  label: 'Encadreurs uniquement' },
]

function NotificationItem({ notif, onLire }) {
  return (
    <div
      className={`p-4 border-b last:border-0 flex items-start gap-3 ${
        !notif.lue ? 'bg-primary-50' : 'bg-white'
      }`}
    >
      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${!notif.lue ? 'bg-primary' : 'bg-gray-300'}`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">{notif.titre}</p>
        <p className="text-sm text-gray-600 mt-0.5">{notif.message}</p>
        <p className="text-xs text-gray-400 mt-1">
          {new Date(notif.cree_le).toLocaleString('fr-FR')}
        </p>
      </div>
      {!notif.lue && (
        <button
          onClick={() => onLire(notif.id)}
          className="text-xs text-primary hover:text-primary-700 flex-shrink-0"
        >
          Marquer lu
        </button>
      )}
    </div>
  )
}

export default function GestionNotifications() {
  const [nonLuesSeulement, setNonLuesSeulement] = useState(false)
  const [modalOpen, setModalOpen]               = useState(false)
  const [formData, setFormData]                 = useState({
    titre:         '',
    message:       '',
    role_cible:    'tous',
  })

  const { data, isLoading } = useNotificationsAdmin(
    nonLuesSeulement ? { non_lues_seulement: true } : {}
  )
  const lireMutation     = useLireNotification()
  const toutLireMutation = useToutLire()
  const envoyerMutation  = useEnvoyerGroupe()

  const notifications = data?.notifications ?? data ?? []
  const nbNonLues     = Array.isArray(notifications)
    ? notifications.filter((n) => !n.lue).length
    : 0

  const handleEnvoyer = () => {
    envoyerMutation.mutate(formData, {
      onSuccess: () => {
        setModalOpen(false)
        setFormData({ titre: '', message: '', role_cible: 'tous' })
      },
    })
  }

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-600 mt-1">Gestion et envoi des notifications de groupe</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Send size={16} className="mr-2" />
          Envoyer une notification
        </Button>
      </div>

      {/* Barre d'actions */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={nonLuesSeulement}
              onChange={(e) => setNonLuesSeulement(e.target.checked)}
              className="rounded border-gray-300 text-primary"
            />
            <Filter size={14} />
            Non lues seulement
          </label>
          {nbNonLues > 0 && (
            <span className="text-sm text-gray-500">
              {nbNonLues} non lue(s)
            </span>
          )}
        </div>

        {nbNonLues > 0 && (
          <Button
            variant="outline"
            onClick={() => toutLireMutation.mutate()}
            loading={toutLireMutation.isPending}
          >
            <CheckCheck size={16} className="mr-2" />
            Tout marquer comme lu
          </Button>
        )}
      </div>

      {/* Liste des notifications */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-8 flex justify-center"><LoadingSpinner /></div>
        ) : notifications.length === 0 ? (
          <div className="p-12 text-center">
            <Bell size={40} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500">Aucune notification</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {notifications.map((notif) => (
              <NotificationItem
                key={notif.id}
                notif={notif}
                onLire={(id) => lireMutation.mutate(id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal envoi groupe */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Envoyer une notification de groupe"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Destinataires
            </label>
            <select
              value={formData.role_cible}
              onChange={(e) => setFormData({ ...formData, role_cible: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Titre
            </label>
            <input
              type="text"
              value={formData.titre}
              onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
              placeholder="Ex: Mise à jour de la plateforme"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={4}
              placeholder="Contenu de la notification..."
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleEnvoyer}
              loading={envoyerMutation.isPending}
              disabled={!formData.titre.trim() || !formData.message.trim()}
            >
              <Send size={16} className="mr-2" />
              Envoyer
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
