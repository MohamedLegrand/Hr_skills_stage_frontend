import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-hot-toast'
import adminService from '../api/adminService'

const extraireErreur = (err) => {
  const detail = err.response?.data?.detail
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) return detail.map((d) => d.msg).join(', ')
  return err.response?.data?.message || 'Une erreur est survenue'
}

// ── Tableau de bord ───────────────────────────────────────────
export const useTableauBord = () =>
  useQuery({
    queryKey: ['admin', 'tableau-bord'],
    queryFn: () => adminService.getTableauBord().then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })

// ── Inscriptions ─────────────────────────────────────────────
export const useInscriptions = (params) =>
  useQuery({
    queryKey: ['admin', 'inscriptions', params],
    queryFn: () => adminService.getInscriptions(params).then((r) => r.data),
    staleTime: 2 * 60 * 1000,
  })

export const useInscriptionDetail = (id) =>
  useQuery({
    queryKey: ['admin', 'inscriptions', id],
    queryFn: () => adminService.getInscriptionDetail(id).then((r) => r.data),
    enabled: !!id,
  })

export const useValiderInscription = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) =>
      adminService.validerInscription(id, data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'inscriptions'] })
      queryClient.invalidateQueries({ queryKey: ['admin', 'tableau-bord'] })
      toast.success('Inscription validée avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export const useRefuserInscription = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) =>
      adminService.refuserInscription(id, data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'inscriptions'] })
      queryClient.invalidateQueries({ queryKey: ['admin', 'tableau-bord'] })
      toast.success('Inscription refusée')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export const useTerminerStage = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id) => adminService.terminerStage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'inscriptions'] })
      queryClient.invalidateQueries({ queryKey: ['admin', 'tableau-bord'] })
      toast.success('Stage marqué comme terminé')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

// ── Offres de stage ──────────────────────────────────────────
export const useOffres = (params) =>
  useQuery({
    queryKey: ['admin', 'offres', params],
    queryFn: () => adminService.getOffres(params).then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })

export const useCreerOffre = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data) => adminService.creerOffre(data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'offres'] })
      queryClient.invalidateQueries({ queryKey: ['admin', 'tableau-bord'] })
      toast.success('Offre créée avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export const useModifierOffre = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) =>
      adminService.modifierOffre(id, data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'offres'] })
      toast.success('Offre modifiée avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export const useArchiverOffre = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id) => adminService.archiverOffre(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'offres'] })
      queryClient.invalidateQueries({ queryKey: ['admin', 'tableau-bord'] })
      toast.success('Offre archivée')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

// ── Utilisateurs ─────────────────────────────────────────────
export const useUtilisateurs = (params) =>
  useQuery({
    queryKey: ['admin', 'utilisateurs', params],
    queryFn: () => adminService.getUtilisateurs(params).then((r) => r.data),
    staleTime: 3 * 60 * 1000,
  })

export const useEncadreurs = () =>
  useQuery({
    queryKey: ['admin', 'encadreurs'],
    queryFn: () => adminService.getEncadreurs().then((r) => r.data),
    staleTime: 10 * 60 * 1000,
  })

export const useStatsRoles = () =>
  useQuery({
    queryKey: ['admin', 'stats-roles'],
    queryFn: () => adminService.getStatsRoles().then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })

export const useCreerUtilisateur = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data) => adminService.creerUtilisateur(data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'utilisateurs'] })
      queryClient.invalidateQueries({ queryKey: ['admin', 'stats-roles'] })
      toast.success('Utilisateur créé avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export const useModifierUtilisateur = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) =>
      adminService.modifierUtilisateur(id, data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'utilisateurs'] })
      toast.success('Utilisateur modifié avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export const useDesactiverUtilisateur = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id) => adminService.desactiverUtilisateur(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'utilisateurs'] })
      toast.success('Utilisateur désactivé')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export const useActiverUtilisateur = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id) => adminService.activerUtilisateur(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'utilisateurs'] })
      toast.success('Utilisateur réactivé')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

// ── Paiements ────────────────────────────────────────────────
export const usePaiements = (params) =>
  useQuery({
    queryKey: ['admin', 'paiements', params],
    queryFn: () => adminService.getPaiements(params).then((r) => r.data),
    staleTime: 2 * 60 * 1000,
  })

export const usePaiementDetail = (id) =>
  useQuery({
    queryKey: ['admin', 'paiements', id],
    queryFn: () => adminService.getPaiementDetail(id).then((r) => r.data),
    enabled: !!id,
  })

export const usePaiementsByInscription = (inscriptionId) =>
  useQuery({
    queryKey: ['admin', 'paiements', 'inscription', inscriptionId],
    queryFn: () =>
      adminService.getPaiementsByInscription(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })

// ── Documents ────────────────────────────────────────────────
export const useDocuments = (inscriptionId) =>
  useQuery({
    queryKey: ['admin', 'documents', inscriptionId],
    queryFn: () =>
      adminService.getDocumentsByInscription(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })

export const useValiderDocument = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (documentId) => adminService.validerDocument(documentId),
    onSuccess: (_, documentId, ctx) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'documents'] })
      toast.success('Document validé')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export const useRejeterDocument = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ documentId, data }) =>
      adminService.rejeterDocument(documentId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'documents'] })
      toast.success('Document rejeté')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

// ── Présences ────────────────────────────────────────────────
export const usePresences = (inscriptionId) =>
  useQuery({
    queryKey: ['admin', 'presences', inscriptionId],
    queryFn: () =>
      adminService.getPresences(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })

export const useResumePresences = (inscriptionId) =>
  useQuery({
    queryKey: ['admin', 'presences', inscriptionId, 'resume'],
    queryFn: () =>
      adminService.getResumePresences(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })

export const useCreerPresence = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data) => adminService.creerPresence(data).then((r) => r.data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['admin', 'presences', variables.inscription_id],
      })
      toast.success('Présence enregistrée')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

// ── Évaluations ──────────────────────────────────────────────
export const useEvaluations = (inscriptionId) =>
  useQuery({
    queryKey: ['admin', 'evaluations', inscriptionId],
    queryFn: () =>
      adminService.getEvaluations(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })

export const useEvaluationDetail = (id) =>
  useQuery({
    queryKey: ['admin', 'evaluations', 'detail', id],
    queryFn: () =>
      adminService.getEvaluationDetail(id).then((r) => r.data),
    enabled: !!id,
  })

// ── Conventions ──────────────────────────────────────────────
export const useConvention = (inscriptionId) =>
  useQuery({
    queryKey: ['admin', 'conventions', inscriptionId],
    queryFn: () =>
      adminService.getConvention(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
    retry: false,
  })

export const useGenererConvention = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data) =>
      adminService.genererConvention(data).then((r) => r.data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['admin', 'conventions', variables.inscription_id],
      })
      toast.success('Convention générée avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

// ── Rapports & Attestations ──────────────────────────────────
export const useRapports = (inscriptionId) =>
  useQuery({
    queryKey: ['admin', 'rapports', inscriptionId],
    queryFn: () =>
      adminService.getRapports(inscriptionId).then((r) => r.data),
    enabled: !!inscriptionId,
  })

export const useGenererAttestation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (inscriptionId) =>
      adminService.genererAttestation(inscriptionId).then((r) => r.data),
    onSuccess: (_, inscriptionId) => {
      queryClient.invalidateQueries({
        queryKey: ['admin', 'rapports', inscriptionId],
      })
      toast.success('Attestation générée avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

// ── Notifications ────────────────────────────────────────────
export const useNotificationsAdmin = (params) =>
  useQuery({
    queryKey: ['admin', 'notifications', params],
    queryFn: () =>
      adminService.getNotifications(params).then((r) => r.data),
    staleTime: 30 * 1000,
  })

export const useCompterNonLuesAdmin = () =>
  useQuery({
    queryKey: ['admin', 'notifications', 'non-lues'],
    queryFn: () => adminService.compterNonLues().then((r) => r.data),
    refetchInterval: 30_000,
  })

export const useLireNotification = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id) => adminService.lireNotification(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'notifications'] })
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export const useToutLire = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => adminService.toutLire(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'notifications'] })
      toast.success('Toutes les notifications marquées comme lues')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

export const useEnvoyerGroupe = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data) => adminService.envoyerGroupe(data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'notifications'] })
      toast.success('Notification envoyée avec succès')
    },
    onError: (err) => toast.error(extraireErreur(err)),
  })
}

// ── Journal d'audit ──────────────────────────────────────────
export const useJournalAudit = (params) =>
  useQuery({
    queryKey: ['admin', 'audit', params],
    queryFn: () => adminService.getJournalAudit(params).then((r) => r.data),
    staleTime: 60 * 1000,
  })

export const useStatsActions = () =>
  useQuery({
    queryKey: ['admin', 'audit-stats'],
    queryFn: () => adminService.getStatsActions().then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })
