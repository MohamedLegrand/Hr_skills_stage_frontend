import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-hot-toast'
import encadreurService from '../api/encadreurService'
import useAuthStore from '@/store/authStore'

export const KEYS = {
  tableauBord:     ['encadreur', 'tableau-bord'],
  inscription:     (id)  => ['encadreur', 'inscriptions', id],
  documents:       (id)  => ['encadreur', 'documents', id],
  paiements:       (id)  => ['encadreur', 'paiements', id],
  presences:       (id)  => ['encadreur', 'presences', id],
  resumePresences: (id)  => ['encadreur', 'presences', id, 'resume'],
  evaluations:     (id)  => ['encadreur', 'evaluations', id],
  convention:      (id)  => ['encadreur', 'convention', id],
  rapports:        (id)  => ['encadreur', 'rapports', id],
  notifications:   ['encadreur', 'notifications'],
  nonLues:         ['encadreur', 'notifications', 'non-lues'],
  profil:          ['encadreur', 'profil'],
}

const extraireErreur = (err) => {
  const detail = err.response?.data?.detail
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) return detail.map((d) => d.msg).join(', ')
  return err.response?.data?.message || 'Une erreur est survenue'
}

// ── Tableau de bord ───────────────────────────────────────────
export function useTableauBordEncadreur() {
  return useQuery({
    queryKey: KEYS.tableauBord,
    queryFn: () => encadreurService.tableauBord().then((r) => r.data),
    staleTime: 3 * 60 * 1000,
  })
}

// ── Inscription ───────────────────────────────────────────────
export function useInscription(id) {
  return useQuery({
    queryKey: KEYS.inscription(id),
    queryFn: () => encadreurService.detailInscription(id).then((r) => r.data),
    enabled: !!id,
  })
}

// ── Documents ─────────────────────────────────────────────────
export function useDocumentsEncadreur(inscriptionId) {
  return useQuery({
    queryKey: KEYS.documents(inscriptionId),
    queryFn: () => encadreurService.getDocuments(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })
}

export function useValiderDocumentEncadreur() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (documentId) => encadreurService.validerDocument(documentId),
    onSuccess: (_, __, ctx) => {
      queryClient.invalidateQueries({ queryKey: ['encadreur', 'documents'] })
      toast.success('Document validé')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export function useRejeterDocumentEncadreur() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ documentId, data }) =>
      encadreurService.rejeterDocument(documentId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['encadreur', 'documents'] })
      toast.success('Document rejeté')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

// ── Paiements ─────────────────────────────────────────────────
export function usePaiementsByInscriptionEncadreur(inscriptionId) {
  return useQuery({
    queryKey: KEYS.paiements(inscriptionId),
    queryFn: () =>
      encadreurService.getPaiementsByInscription(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })
}

// ── Présences ─────────────────────────────────────────────────
export function usePresencesEncadreur(inscriptionId) {
  return useQuery({
    queryKey: KEYS.presences(inscriptionId),
    queryFn: () => encadreurService.getPresences(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })
}

export function useResumePresencesEncadreur(inscriptionId) {
  return useQuery({
    queryKey: KEYS.resumePresences(inscriptionId),
    queryFn: () =>
      encadreurService.getResumePresences(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })
}

export function useCreerPresenceEncadreur() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data) => encadreurService.creerPresence(data).then((r) => r.data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: KEYS.presences(variables.inscription_id),
      })
      queryClient.invalidateQueries({
        queryKey: KEYS.resumePresences(variables.inscription_id),
      })
      toast.success('Présence enregistrée')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

// ── Évaluations ───────────────────────────────────────────────
export function useEvaluationsEncadreur(inscriptionId) {
  return useQuery({
    queryKey: KEYS.evaluations(inscriptionId),
    queryFn: () => encadreurService.getEvaluations(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })
}

export function useEvaluationDetailEncadreur(id) {
  return useQuery({
    queryKey: ['encadreur', 'evaluations', 'detail', id],
    queryFn: () => encadreurService.getEvaluationDetail(id).then((r) => r.data),
    enabled: !!id,
  })
}

export function useCreerEvaluation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data) => encadreurService.creerEvaluation(data).then((r) => r.data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: KEYS.evaluations(variables.inscription_id),
      })
      queryClient.invalidateQueries({ queryKey: KEYS.tableauBord })
      toast.success('Évaluation créée avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export function useModifierEvaluation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) =>
      encadreurService.modifierEvaluation(id, data).then((r) => r.data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: KEYS.evaluations(data.inscription_id),
      })
      toast.success('Évaluation modifiée')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

// ── Convention ────────────────────────────────────────────────
export function useConventionEncadreur(inscriptionId) {
  return useQuery({
    queryKey: KEYS.convention(inscriptionId),
    queryFn: () => encadreurService.getConvention(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
    retry: false,
  })
}

// ── Rapports ──────────────────────────────────────────────────
export function useRapportsEncadreur(inscriptionId) {
  return useQuery({
    queryKey: KEYS.rapports(inscriptionId),
    queryFn: () => encadreurService.getRapports(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })
}

// ── Notifications ─────────────────────────────────────────────
export function useNotificationsEncadreur(nonLuesSeulement = false) {
  return useQuery({
    queryKey: [...KEYS.notifications, { nonLuesSeulement }],
    queryFn: () =>
      encadreurService.getNotifications(
        nonLuesSeulement ? { non_lues_seulement: true } : {}
      ).then((r) => r.data),
    staleTime: 30 * 1000,
  })
}

export function useCompterNonLuesEncadreur() {
  return useQuery({
    queryKey: KEYS.nonLues,
    queryFn: () => encadreurService.compterNonLues().then((r) => r.data),
    refetchInterval: 30_000,
  })
}

export function useLireNotificationEncadreur() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id) => encadreurService.lireNotification(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEYS.notifications })
      queryClient.invalidateQueries({ queryKey: KEYS.nonLues })
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export function useToutLireEncadreur() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => encadreurService.toutLire(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEYS.notifications })
      queryClient.invalidateQueries({ queryKey: KEYS.nonLues })
      toast.success('Toutes les notifications marquées comme lues')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

// ── Profil ────────────────────────────────────────────────────
export function useMonProfilEncadreur() {
  return useQuery({
    queryKey: KEYS.profil,
    queryFn: () => encadreurService.monProfil().then((r) => r.data),
    staleTime: 10 * 60 * 1000,
  })
}

export function useModifierProfilEncadreur() {
  const queryClient = useQueryClient()
  const mettreAJour = useAuthStore((s) => s.mettreAJourUtilisateur)
  return useMutation({
    mutationFn: (data) => encadreurService.modifierProfil(data).then((r) => r.data),
    onSuccess: (data) => {
      mettreAJour(data)
      queryClient.invalidateQueries({ queryKey: KEYS.profil })
      toast.success('Profil mis à jour')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export function useChangerMotDePasseEncadreur() {
  return useMutation({
    mutationFn: (data) => encadreurService.changerMotDePasse(data).then((r) => r.data),
    onSuccess: () => toast.success('Mot de passe modifié avec succès'),
    onError: (err) => toast.error(extraireErreur(err)),
  })
}
