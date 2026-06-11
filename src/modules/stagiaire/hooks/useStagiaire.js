import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-hot-toast'
import stagiaireService from '../api/stagiaireService'
import useAuthStore from '@/store/authStore'

export const KEYS = {
  tableauBord:     ['stagiaire', 'tableau-bord'],
  inscriptions:    ['stagiaire', 'inscriptions'],
  offres:          (params) => ['stagiaire', 'offres', params],
  documents:       (id) => ['stagiaire', 'documents', id],
  paiements:       (id) => ['stagiaire', 'paiements', id],
  presences:       (id) => ['stagiaire', 'presences', id],
  resumePresences: (id) => ['stagiaire', 'presences', id, 'resume'],
  evaluations:     (id) => ['stagiaire', 'evaluations', id],
  convention:      (id) => ['stagiaire', 'convention', id],
  rapports:        (id) => ['stagiaire', 'rapports', id],
  notifications:   ['stagiaire', 'notifications'],
  nonLues:         ['stagiaire', 'notifications', 'non-lues'],
  profil:          ['stagiaire', 'profil'],
}

const extraireErreur = (err) => {
  const detail = err.response?.data?.detail
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) return detail.map((d) => d.msg).join(', ')
  return err.response?.data?.message || 'Une erreur est survenue'
}

export function useTableauBord() {
  return useQuery({
    queryKey: KEYS.tableauBord,
    queryFn: () => stagiaireService.tableauBord().then((r) => r.data),
  })
}

export function useMesInscriptions() {
  return useQuery({
    queryKey: KEYS.inscriptions,
    queryFn: () => stagiaireService.mesInscriptions().then((r) => r.data),
  })
}

export function usePostuler() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (offreId) => stagiaireService.postuler(offreId).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEYS.inscriptions })
      queryClient.invalidateQueries({ queryKey: KEYS.tableauBord })
      toast.success('Candidature envoyée avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export function useOffres(params = {}) {
  return useQuery({
    queryKey: KEYS.offres(params),
    queryFn: () => stagiaireService.listeOffres(params).then((r) => r.data),
  })
}

export function useMesDocuments(inscriptionId) {
  return useQuery({
    queryKey: KEYS.documents(inscriptionId),
    queryFn: () => stagiaireService.mesDocuments(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })
}

export function useDeposerDocument() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ inscriptionId, typeCode, fichier }) =>
      stagiaireService.deposerDocument(inscriptionId, typeCode, fichier).then((r) => r.data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: KEYS.documents(variables.inscriptionId) })
      queryClient.invalidateQueries({ queryKey: KEYS.tableauBord })
      toast.success('Document déposé avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export function useHistoriquePaiements(inscriptionId) {
  return useQuery({
    queryKey: KEYS.paiements(inscriptionId),
    queryFn: () => stagiaireService.historiquePaiements(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })
}

export function useInitierPaiement() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (donnees) => stagiaireService.initierPaiement(donnees).then((r) => r.data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: KEYS.paiements(variables.inscription_id) })
      queryClient.invalidateQueries({ queryKey: KEYS.tableauBord })
      toast.success('Paiement initié avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export function useMesPresences(inscriptionId) {
  return useQuery({
    queryKey: KEYS.presences(inscriptionId),
    queryFn: () => stagiaireService.mesPresences(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })
}

export function useResumePresences(inscriptionId) {
  return useQuery({
    queryKey: KEYS.resumePresences(inscriptionId),
    queryFn: () => stagiaireService.resumePresences(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })
}

export function useMesEvaluations(inscriptionId) {
  return useQuery({
    queryKey: KEYS.evaluations(inscriptionId),
    queryFn: () => stagiaireService.mesEvaluations(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })
}

export function useDetailEvaluation(id) {
  return useQuery({
    queryKey: ['stagiaire', 'evaluations', 'detail', id],
    queryFn: () => stagiaireService.detailEvaluation(id).then((r) => r.data),
    enabled: !!id,
  })
}

export function useMaConvention(inscriptionId) {
  return useQuery({
    queryKey: KEYS.convention(inscriptionId),
    queryFn: () => stagiaireService.maConvention(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
    retry: false,
  })
}

export function useMesRapports(inscriptionId) {
  return useQuery({
    queryKey: KEYS.rapports(inscriptionId),
    queryFn: () => stagiaireService.mesRapports(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })
}

export function useGenererAttestation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (inscriptionId) =>
      stagiaireService.genererAttestation(inscriptionId).then((r) => r.data),
    onSuccess: (_, inscriptionId) => {
      queryClient.invalidateQueries({ queryKey: KEYS.rapports(inscriptionId) })
      toast.success('Attestation générée avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export function useMesNotifications(nonLuesSeulement = false) {
  return useQuery({
    queryKey: [...KEYS.notifications, { nonLuesSeulement }],
    queryFn: () =>
      stagiaireService.mesNotifications(nonLuesSeulement).then((r) => r.data),
    staleTime: 30 * 1000,
  })
}

export function useCompterNonLues() {
  return useQuery({
    queryKey: KEYS.nonLues,
    queryFn: () => stagiaireService.compterNonLues().then((r) => r.data),
    refetchInterval: 30_000,
  })
}

export function useMarquerLu() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id) => stagiaireService.marquerLu(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEYS.notifications })
      queryClient.invalidateQueries({ queryKey: KEYS.nonLues })
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export function useToutMarquerLu() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => stagiaireService.toutMarquerLu(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEYS.notifications })
      queryClient.invalidateQueries({ queryKey: KEYS.nonLues })
      toast.success('Toutes les notifications marquées comme lues')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export function useMonProfil() {
  return useQuery({
    queryKey: KEYS.profil,
    queryFn: () => stagiaireService.monProfil().then((r) => r.data),
    staleTime: 10 * 60 * 1000,
  })
}

export function useModifierProfil() {
  const queryClient = useQueryClient()
  const mettreAJour = useAuthStore((s) => s.mettreAJourUtilisateur)
  return useMutation({
    mutationFn: (donnees) => stagiaireService.modifierProfil(donnees).then((r) => r.data),
    onSuccess: (data) => {
      mettreAJour(data)
      queryClient.invalidateQueries({ queryKey: KEYS.profil })
      toast.success('Profil mis à jour')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export function useChangerMotDePasse() {
  return useMutation({
    mutationFn: (donnees) =>
      stagiaireService.changerMotDePasse(donnees).then((r) => r.data),
    onSuccess: () => {
      toast.success('Mot de passe modifié avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}
