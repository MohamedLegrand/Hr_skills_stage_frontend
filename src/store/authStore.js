import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAuthStore = create(
  persist(
    (set, get) => ({
      // ── État ─────────────────────────────────────────────
      utilisateur:           null,
      jetonAcces:            null,
      jetonRafraichissement: null,
      estConnecte:           false,

      // ── Actions ──────────────────────────────────────────

      // Appelée après connexion ou inscription réussie
      connecter: (utilisateur, jetonAcces, jetonRafraichissement) => {
        set({
          utilisateur,
          jetonAcces,
          jetonRafraichissement,
          estConnecte: true,
        })
      },

      // Mettre à jour uniquement le jeton d'accès (refresh)
      mettreAJourJeton: (jetonAcces) => {
        set({ jetonAcces })
      },

      // Mettre à jour le profil utilisateur
      mettreAJourUtilisateur: (donnees) => {
        set((state) => ({
          utilisateur: { ...state.utilisateur, ...donnees },
        }))
      },

      // Déconnexion — vide tout le store
      deconnecter: () => {
        set({
          utilisateur:           null,
          jetonAcces:            null,
          jetonRafraichissement: null,
          estConnecte:           false,
        })
      },

      // ── Sélecteurs ────────────────────────────────────────
      obtenirRole: () => get().utilisateur?.role ?? null,

      estAdmin:     () => get().utilisateur?.role === 'admin',
      estEncadreur: () => get().utilisateur?.role === 'encadreur',
      estStagiaire: () => get().utilisateur?.role === 'stagiaire',
    }),
    {
      name: 'hr-skills-auth',     // clé localStorage
      partialize: (state) => ({   // persister seulement ces champs
        utilisateur:           state.utilisateur,
        jetonAcces:            state.jetonAcces,
        jetonRafraichissement: state.jetonRafraichissement,
        estConnecte:           state.estConnecte,
      }),
    }
  )
)

export default useAuthStore