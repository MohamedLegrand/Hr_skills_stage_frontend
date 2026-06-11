import { Link } from 'react-router-dom'
import { useOffres, usePostuler } from '../hooks/useStagiaire'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import Badge from '@/components/common/Badge'
import Button from '@/components/common/Button'

export default function PostulerPage() {
  const { data, isLoading, isError } = useOffres({ statut: 'ouvert' })
  const postuler = usePostuler()
  const offres = data?.offres ?? []

  const handlePostuler = (offreId) => {
    if (window.confirm('Confirmer votre candidature pour cette offre ?')) {
      postuler.mutate(offreId)
    }
  }

  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/stagiaire/inscriptions" className="text-gray-400 hover:text-primary">
          <i className="ti ti-arrow-left text-xl" aria-hidden="true" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Postuler à un stage</h1>
          <p className="text-gray-400 text-sm">Offres de stage ouvertes</p>
        </div>
      </div>

      {isLoading && <LoadingSpinner />}

      {isError && (
        <div className="bg-danger-50 border border-danger-100 rounded-xl p-6 text-center text-danger">
          Impossible de charger les offres
        </div>
      )}

      {!isLoading && !isError && offres.length === 0 && (
        <div className="bg-white rounded-xl border border-border p-8 text-center text-gray-500">
          Aucune offre ouverte pour le moment
        </div>
      )}

      <div className="space-y-4">
        {offres.map((offre) => (
          <div key={offre.id} className="bg-white rounded-xl border border-border p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">{offre.titre}</h3>
                  <Badge color="green">Ouvert</Badge>
                </div>
                <p className="text-sm text-primary font-medium">{offre.domaine}</p>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{offre.description}</p>
                <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500">
                  <span>{offre.date_debut} → {offre.date_fin}</span>
                  <span>{offre.places_dispo} place(s) disponible(s)</span>
                </div>
              </div>
              <Button
                onClick={() => handlePostuler(offre.id)}
                loading={postuler.isPending}
                disabled={offre.statut !== 'ouvert'}
              >
                Postuler
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
