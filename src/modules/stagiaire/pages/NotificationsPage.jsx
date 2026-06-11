import { useState } from 'react'
import { Bell, CheckCheck, Filter } from 'lucide-react'
import {
  useMesNotifications,
  useMarquerLu,
  useToutMarquerLu,
} from '../hooks/useStagiaire'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import Button from '@/components/common/Button'

function NotificationItem({ notif, onLire }) {
  const dateStr = new Date(notif.cree_le).toLocaleString('fr-FR', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
  })

  return (
    <div
      className={`p-4 border-b border-gray-50 last:border-0 flex items-start gap-3 ${
        !notif.lue ? 'bg-primary-50' : 'bg-white'
      }`}
    >
      <div className="flex-shrink-0 mt-1">
        <div className={`w-2 h-2 rounded-full ${!notif.lue ? 'bg-primary' : 'bg-gray-200'}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${!notif.lue ? 'text-gray-900' : 'text-gray-600'}`}>
          {notif.titre}
        </p>
        <p className="text-sm text-gray-500 mt-0.5">{notif.message}</p>
        <p className="text-xs text-gray-400 mt-1">{dateStr}</p>
      </div>
      {!notif.lue && (
        <button
          onClick={() => onLire(notif.id)}
          className="text-xs text-primary hover:text-primary-700 flex-shrink-0 transition-colors"
        >
          Lu
        </button>
      )}
    </div>
  )
}

export default function NotificationsPage() {
  const [nonLuesSeulement, setNonLuesSeulement] = useState(false)

  const { data, isLoading }  = useMesNotifications(nonLuesSeulement)
  const lireMutation         = useMarquerLu()
  const toutLireMutation     = useToutMarquerLu()

  const notifications = data?.notifications ?? (Array.isArray(data) ? data : [])
  const nbNonLues     = notifications.filter((n) => !n.lue).length

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-400 text-sm mt-1">
            {nbNonLues > 0 ? `${nbNonLues} non lue(s)` : 'Tout est lu'}
          </p>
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

      {/* Filtre */}
      <label className="flex items-center gap-2 text-sm text-gray-600 mb-4 cursor-pointer w-fit">
        <input
          type="checkbox"
          checked={nonLuesSeulement}
          onChange={(e) => setNonLuesSeulement(e.target.checked)}
          className="rounded border-gray-300 text-primary focus:ring-primary-200"
        />
        <Filter size={14} />
        Non lues seulement
      </label>

      {/* Liste */}
      <div className="bg-white rounded-xl border border-border overflow-hidden">
        {isLoading ? (
          <div className="p-8 flex justify-center"><LoadingSpinner /></div>
        ) : notifications.length === 0 ? (
          <div className="p-12 text-center">
            <Bell size={40} className="mx-auto text-primary-200 mb-3" />
            <p className="font-medium text-gray-900">Aucune notification</p>
            <p className="text-gray-400 text-sm mt-1">
              {nonLuesSeulement ? 'Aucune notification non lue' : 'Vous êtes à jour !'}
            </p>
          </div>
        ) : (
          notifications.map((notif) => (
            <NotificationItem
              key={notif.id}
              notif={notif}
              onLire={(id) => lireMutation.mutate(id)}
            />
          ))
        )}
      </div>
    </div>
  )
}
