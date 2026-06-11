import { BrowserRouter, Routes, Route } from 'react-router-dom'

import AuthLayout        from '@/layouts/AuthLayout'
import StagiaireLayout   from '@/layouts/StagiaireLayout'
import PrivateRoute      from '@/routes/PrivateRoute'
import RoleRoute         from '@/routes/RoleRoute'
import RedirectionRacine from '@/routes/RedirectionRacine'

import LandingPage        from '@/pages/LandingPage'
import LoginPage          from '@/modules/authentification/pages/LoginPage'
import RegisterPage       from '@/modules/authentification/pages/RegisterPage'

import StagiaireDashboard  from '@/modules/stagiaire/pages/StagiaireDashboard'
import MesInscriptionsPage from '@/modules/stagiaire/pages/MesInscriptionsPage'
import MesDocumentsPage    from '@/modules/stagiaire/pages/MesDocumentsPage'
import PaymentInitPage     from '@/modules/stagiaire/pages/PaymentInitPage'
import ConventionPage      from '@/modules/stagiaire/pages/ConventionPage'
import MesRapportsPage     from '@/modules/stagiaire/pages/MesRapportsPage'
import PostulerPage        from '@/modules/stagiaire/pages/PostulerPage'
import ProfilPage          from '@/modules/stagiaire/pages/ProfilPage'
import NotificationsPage   from '@/modules/stagiaire/pages/NotificationsPage'

// ==================== ADMIN MODULE ====================
import AdminLayout from '@/modules/admin/layouts/AdminLayout'
import AdminDashboard from '@/modules/admin/pages/AdminDashboard'
import GestionInscriptions from '@/modules/admin/pages/GestionInscriptions'
import GestionOffres from '@/modules/admin/pages/GestionOffres'
import GestionUtilisateurs from '@/modules/admin/pages/GestionUtilisateurs'
import GestionPaiements from '@/modules/admin/pages/GestionPaiements'
import GestionDocuments from '@/modules/admin/pages/GestionDocuments'
import JournalAudit from '@/modules/admin/pages/JournalAudit'
import GestionConventions from '@/modules/admin/pages/GestionConventions'
import GestionRapports from '@/modules/admin/pages/GestionRapports'
import GestionNotifications from '@/modules/admin/pages/GestionNotifications'

// ==================== ENCADREUR MODULE ====================
// À créer ultérieurement
import EncadreurLayout from '@/modules/encadreur/layouts/EncadreurLayout'
import EncadreurDashboard from '@/modules/encadreur/pages/EncadreurDashboard'
import EncadreurStagiaires from '@/modules/encadreur/pages/EncadreurStagiaires'
import EncadreurEvaluations from '@/modules/encadreur/pages/EncadreurEvaluations'
import EncadreurPresences from '@/modules/encadreur/pages/EncadreurPresences'
import EncadreurProfil from '@/modules/encadreur/pages/EncadreurProfil'
import EncadreurRapports from '@/modules/encadreur/pages/EncadreurRapports'

const EnConstruction = ({ titre }) => (
  <div className="min-h-screen flex items-center justify-center bg-surface">
    <div className="text-center">
      <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <i className="ti ti-tool text-primary text-2xl" aria-hidden="true" />
      </div>
      <h1 className="text-lg font-bold text-gray-900">{titre}</h1>
      <p className="text-gray-400 text-sm mt-1">En cours de développement</p>
    </div>
  </div>
)

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── Landing ── */}
        <Route path="/" element={<LandingPage />} />

        {/* ── Auth ── */}
        <Route element={<AuthLayout />}>
          <Route path="/connexion"           element={<LoginPage />} />
          <Route path="/inscription"         element={<RegisterPage />} />
          <Route path="/mot-de-passe-oublie" element={<EnConstruction titre="Mot de passe oublié" />} />
          <Route path="/reinitialiser-mdp"   element={<EnConstruction titre="Réinitialisation" />} />
        </Route>

        {/* ── Redirection racine ── */}
        <Route path="/dashboard" element={<PrivateRoute><RedirectionRacine /></PrivateRoute>} />

        {/* ── Espace Stagiaire ── */}
        <Route element={
          <PrivateRoute>
            <RoleRoute roles={['stagiaire']}>
              <StagiaireLayout />
            </RoleRoute>
          </PrivateRoute>
        }>
          <Route path="/stagiaire"                       element={<StagiaireDashboard />} />
          <Route path="/stagiaire/inscriptions"          element={<MesInscriptionsPage />} />
          <Route path="/stagiaire/inscriptions/postuler" element={<PostulerPage />} />
          <Route path="/stagiaire/documents"             element={<MesDocumentsPage />} />
          <Route path="/stagiaire/paiement"              element={<PaymentInitPage />} />
          <Route path="/stagiaire/convention"            element={<ConventionPage />} />
          <Route path="/stagiaire/rapports"              element={<MesRapportsPage />} />
          <Route path="/profil"         element={<ProfilPage />} />
          <Route path="/notifications"  element={<NotificationsPage />} />
        </Route>

        {/* ── Espace Administrateur ── */}
        <Route element={
          <PrivateRoute>
            <RoleRoute roles={['admin']}>
              <AdminLayout />
            </RoleRoute>
          </PrivateRoute>
        }>
          <Route path="/admin"                       element={<AdminDashboard />} />
          <Route path="/admin/inscriptions"          element={<GestionInscriptions />} />
          <Route path="/admin/offres"                element={<GestionOffres />} />
          <Route path="/admin/utilisateurs"          element={<GestionUtilisateurs />} />
          <Route path="/admin/paiements"             element={<GestionPaiements />} />
          <Route path="/admin/documents"             element={<GestionDocuments />} />
          <Route path="/admin/audit"                 element={<JournalAudit />} />
          <Route path="/admin/conventions"           element={<GestionConventions />} />
          <Route path="/admin/rapports"              element={<GestionRapports />} />
          <Route path="/admin/notifications"         element={<GestionNotifications />} />
        </Route>

        {/* ── Espace Encadreur ── */}
        <Route element={
          <PrivateRoute>
            <RoleRoute roles={['encadreur']}>
              <EncadreurLayout />
            </RoleRoute>
          </PrivateRoute>
        }>
          <Route path="/encadreur"                element={<EncadreurDashboard />} />
          <Route path="/encadreur/stagiaires"     element={<EncadreurStagiaires />} />
          <Route path="/encadreur/evaluations"    element={<EncadreurEvaluations />} />
          <Route path="/encadreur/presences"      element={<EncadreurPresences />} />
          <Route path="/encadreur/rapports"       element={<EncadreurRapports />} />
          <Route path="/encadreur/profil"         element={<EncadreurProfil />} />
        </Route>

        {/* ── 404 ── */}
        <Route path="*" element={<EnConstruction titre="Page introuvable" />} />

      </Routes>
    </BrowserRouter>
  )
}