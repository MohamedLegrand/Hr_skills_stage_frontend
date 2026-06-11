import {
  Users,
  Clock,
  CheckCircle,
  FileCheck,
  CreditCard,
  DollarSign,
  Briefcase,
  AlertCircle,
} from 'lucide-react'
import { useTableauBord } from '../hooks/useAdmin'
import StatCard from '@/components/common/StatCard'
import LoadingSpinner from '@/components/common/LoadingSpinner'

export default function AdminDashboard() {
  const { data: tableauBord, isLoading } = useTableauBord()

  if (isLoading) return <LoadingSpinner />

  const stats = tableauBord || {}

  const statItems = [
    {
      title: 'Total Stagiaires',
      value: stats.total_stagiaires || 0,
      icon: Users,
      color: 'bg-primary',
    },
    {
      title: 'Inscriptions en attente',
      value: stats.inscriptions_en_attente || 0,
      icon: Clock,
      color: 'bg-warning',
    },
    {
      title: 'Stages en cours',
      value: stats.stages_en_cours || 0,
      icon: CheckCircle,
      color: 'bg-success',
    },
    {
      title: 'Stages terminés',
      value: stats.stages_termines || 0,
      icon: FileCheck,
      color: 'bg-hrblue',
    },
    {
      title: 'Documents à valider',
      value: stats.documents_a_valider || 0,
      icon: AlertCircle,
      color: 'bg-accent',
    },
    {
      title: 'Paiements confirmés',
      value: stats.paiements_confirmes || 0,
      icon: CreditCard,
      color: 'bg-primary-700',
    },
    {
      title: 'Total recettes',
      value: `${(stats.total_recettes || 0).toLocaleString()} FCFA`,
      icon: DollarSign,
      color: 'bg-success-500',
    },
    {
      title: 'Offres ouvertes',
      value: stats.offres_ouvertes || 0,
      icon: Briefcase,
      color: 'bg-hrblue-800',
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-600 mt-1">
          Vue d'ensemble de la plateforme de gestion des stages
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statItems.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Évolution des inscriptions</h3>
          <div className="h-64 flex items-center justify-center text-gray-400">
            Graphique à intégrer
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Répartition par rôle</h3>
          <div className="h-64 flex items-center justify-center text-gray-400">
            Graphique à intégrer
          </div>
        </div>
      </div>
    </div>
  )
}