import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Users, ClipboardCheck, Calendar, LogOut, Menu, X, UserCircle } from 'lucide-react'
import useAuthStore from '@/store/authStore'
import authService from '@/api/services/authService'

const menuItems = [
  { path: '/encadreur', label: 'Tableau de bord', icon: LayoutDashboard },
  { path: '/encadreur/stagiaires', label: 'Mes stagiaires', icon: Users },
  { path: '/encadreur/evaluations', label: 'Évaluations', icon: ClipboardCheck },
  { path: '/encadreur/presences', label: 'Présences', icon: Calendar },
]

export default function EncadreurLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const utilisateur = useAuthStore((s) => s.utilisateur)
  const deconnecter = useAuthStore((s) => s.deconnecter)
  const navigate = useNavigate()

  const handleLogout = async () => {
    try { await authService.deconnexion() } catch {}
    deconnecter()
    navigate('/connexion', { replace: true })
  }

  return (
    <div className="flex h-screen bg-surface">
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-hrblue-800 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          {sidebarOpen && (
            <h1 className="text-xl font-bold">
              HR-Skills <span className="text-accent">Encadreur</span>
            </h1>
          )}
          <button type="button" onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 rounded-lg hover:bg-white/10">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 mt-6">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/encadreur'}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 mx-2 rounded-lg transition-colors ${
                  isActive ? 'bg-primary text-white' : 'text-gray-300 hover:bg-white/10'
                }`
              }
            >
              <item.icon size={20} />
              {sidebarOpen && <span className="ml-3">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center">
            <UserCircle size={40} className="text-gray-400" />
            {sidebarOpen && (
              <div className="ml-3 flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {utilisateur?.nom_complet ?? `${utilisateur?.prenom ?? ''} ${utilisateur?.nom ?? ''}`.trim()}
                </p>
                <p className="text-xs text-gray-400 truncate">{utilisateur?.courriel}</p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center w-full mt-3 px-3 py-2 text-sm text-red-300 hover:bg-red-900/30 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            {sidebarOpen && <span className="ml-3">Déconnexion</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm px-6 py-4">
          <h2 className="text-xl font-semibold text-gray-800">Espace encadreur</h2>
        </header>
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
