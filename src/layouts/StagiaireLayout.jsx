import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import useAuthStore from '@/store/authStore'
import { useCompterNonLues } from '@/modules/stagiaire/hooks/useStagiaire'
import authService from '@/api/services/authService'

const navigation = [
  { to: '/stagiaire',                  label: 'Tableau de bord', icone: 'ti-home',             exact: true },
  { to: '/stagiaire/inscriptions',     label: 'Mes inscriptions', icone: 'ti-file-description' },
  { to: '/stagiaire/documents',        label: 'Mes documents',    icone: 'ti-upload' },
  { to: '/stagiaire/paiement',         label: 'Paiement',         icone: 'ti-credit-card' },
  { to: '/stagiaire/convention',       label: 'Convention',       icone: 'ti-file-certificate' },
  { to: '/stagiaire/rapports',         label: 'Attestation',      icone: 'ti-download' },
]

const navigationCompte = [
  { to: '/profil',       label: 'Mon profil',    icone: 'ti-user' },
  { to: '/notifications',label: 'Notifications', icone: 'ti-bell' },
]

export default function StagiaireLayout() {
  const [sidebarOuverte, setSidebarOuverte] = useState(false)
  const utilisateur  = useAuthStore((s) => s.utilisateur)
  const deconnecter  = useAuthStore((s) => s.deconnecter)
  const navigate     = useNavigate()
  const { data: nonLues } = useCompterNonLues()
  const nbNonLues = nonLues?.non_lues ?? nonLues?.count ?? 0

  const initiales = utilisateur
    ? `${utilisateur.prenom?.[0] ?? ''}${utilisateur.nom?.[0] ?? ''}`.toUpperCase()
    : '?'

  const handleDeconnexion = async () => {
    try { await authService.deconnexion() } catch {}
    deconnecter()
    navigate('/connexion', { replace: true })
  }

  const NavItem = ({ item }) => (
    <NavLink
      to={item.to}
      end={item.exact}
      onClick={() => setSidebarOuverte(false)}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2.5 text-sm rounded-lg mx-2 transition-colors ${
          isActive
            ? 'bg-primary-50 text-primary font-medium'
            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
        }`
      }
    >
      <i className={`ti ${item.icone} text-base`} aria-hidden="true" />
      <span>{item.label}</span>
      {item.icone === 'ti-bell' && nbNonLues > 0 && (
        <span className="ml-auto bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
          {nbNonLues > 9 ? '9+' : nbNonLues}
        </span>
      )}
    </NavLink>
  )

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-gray-100">
        <img src="/images/logo.jpeg" alt="HR-Skills" className="w-8 h-8 rounded-lg object-cover" />
        <div>
          <p className="text-sm font-bold text-gray-900">HR-Skills</p>
          <p className="text-xs text-gray-400">Espace stagiaire</p>
        </div>
      </div>

      {/* Navigation principale */}
      <nav className="flex-1 py-4 space-y-0.5">
        <p className="px-4 text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Menu</p>
        {navigation.map((item) => <NavItem key={item.to} item={item} />)}
        <div className="mx-4 my-3 border-t border-gray-100" />
        <p className="px-4 text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Compte</p>
        {navigationCompte.map((item) => <NavItem key={item.to} item={item} />)}
      </nav>

      {/* Profil utilisateur + déconnexion */}
      <div className="border-t border-gray-100 p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary text-sm font-bold">
            {initiales}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {utilisateur?.prenom} {utilisateur?.nom}
            </p>
            <p className="text-xs text-gray-400 truncate">{utilisateur?.courriel}</p>
          </div>
        </div>
        <button
          onClick={handleDeconnexion}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-danger rounded-lg hover:bg-danger-50 transition-colors"
        >
          <i className="ti ti-logout text-base" aria-hidden="true" />
          Déconnexion
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-surface overflow-hidden">

      {/* Sidebar desktop */}
      <aside className="hidden lg:flex w-60 bg-white border-r border-gray-100 flex-col flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Sidebar mobile — overlay */}
      {sidebarOuverte && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOuverte(false)} />
          <aside className="relative w-60 bg-white flex flex-col z-50">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Topbar */}
        <header className="bg-white border-b border-gray-100 px-4 lg:px-6 h-14 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            {/* Bouton menu mobile */}
            <button
              className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"
              onClick={() => setSidebarOuverte(true)}
              aria-label="Ouvrir le menu"
            >
              <i className="ti ti-menu-2 text-xl" aria-hidden="true" />
            </button>
            <h1 className="text-sm font-medium text-gray-900">
              Bonjour, {utilisateur?.prenom} 👋
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {/* Cloche notifications */}
            <NavLink
              to="/notifications"
              className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
              aria-label="Notifications"
            >
              <i className="ti ti-bell text-lg" aria-hidden="true" />
              {nbNonLues > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-accent text-white text-xs rounded-full flex items-center justify-center">
                  {nbNonLues > 9 ? '9+' : nbNonLues}
                </span>
              )}
            </NavLink>

            {/* Avatar */}
            <NavLink to="/profil" className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-50">
              <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary text-xs font-bold">
                {initiales}
              </div>
            </NavLink>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}