import client from '@/api/client'

const adminService = {
  // ── Tableau de bord ──────────────────────────────────────────
  getTableauBord: () =>
    client.get('/api/v1/admin/tableau-bord'),

  // ── Inscriptions ─────────────────────────────────────────────
  getInscriptions: (params) =>
    client.get('/api/v1/inscriptions/', { params }),
  getInscriptionDetail: (id) =>
    client.get(`/api/v1/inscriptions/${id}`),
  validerInscription: (id, data) =>
    client.put(`/api/v1/inscriptions/${id}/valider`, data),
  refuserInscription: (id, data) =>
    client.put(`/api/v1/inscriptions/${id}/refuser`, data),
  terminerStage: (id) =>
    client.patch(`/api/v1/inscriptions/${id}/terminer`),

  // ── Offres de stage ──────────────────────────────────────────
  getOffres: (params) =>
    client.get('/api/v1/offres-stage/', { params }),
  getOffreDetail: (id) =>
    client.get(`/api/v1/offres-stage/${id}`),
  creerOffre: (data) =>
    client.post('/api/v1/offres-stage/', data),
  modifierOffre: (id, data) =>
    client.put(`/api/v1/offres-stage/${id}`, data),
  archiverOffre: (id) =>
    client.patch(`/api/v1/offres-stage/${id}/archiver`),

  // ── Utilisateurs ─────────────────────────────────────────────
  getUtilisateurs: (params) =>
    client.get('/api/v1/utilisateurs/', { params }),
  getUtilisateurDetail: (id) =>
    client.get(`/api/v1/utilisateurs/${id}`),
  creerUtilisateur: (data) =>
    client.post('/api/v1/utilisateurs/', data),
  modifierUtilisateur: (id, data) =>
    client.put(`/api/v1/utilisateurs/${id}`, data),
  desactiverUtilisateur: (id) =>
    client.patch(`/api/v1/utilisateurs/${id}/desactiver`),
  activerUtilisateur: (id) =>
    client.patch(`/api/v1/utilisateurs/${id}/activer`),
  getEncadreurs: () =>
    client.get('/api/v1/utilisateurs/encadreurs'),
  getStatsRoles: () =>
    client.get('/api/v1/utilisateurs/stats/roles'),

  // ── Paiements ────────────────────────────────────────────────
  getPaiements: (params) =>
    client.get('/api/v1/paiements/', { params }),
  getPaiementDetail: (id) =>
    client.get(`/api/v1/paiements/${id}`),
  getPaiementsByInscription: (inscriptionId) =>
    client.get(`/api/v1/paiements/inscription/${inscriptionId}`),

  // ── Documents ────────────────────────────────────────────────
  getDocumentsByInscription: (inscriptionId) =>
    client.get(`/api/v1/documents/${inscriptionId}`),
  validerDocument: (documentId) =>
    client.patch(`/api/v1/documents/${documentId}/valider`),
  rejeterDocument: (documentId, data) =>
    client.patch(`/api/v1/documents/${documentId}/rejeter`, data),

  // ── Présences ────────────────────────────────────────────────
  creerPresence: (data) =>
    client.post('/api/v1/presences/', data),
  getPresences: (inscriptionId) =>
    client.get(`/api/v1/presences/${inscriptionId}`),
  getResumePresences: (inscriptionId) =>
    client.get(`/api/v1/presences/${inscriptionId}/resume`),

  // ── Évaluations ──────────────────────────────────────────────
  getEvaluations: (inscriptionId) =>
    client.get(`/api/v1/evaluations/${inscriptionId}`),
  getEvaluationDetail: (id) =>
    client.get(`/api/v1/evaluations/detail/${id}`),

  // ── Conventions ──────────────────────────────────────────────
  genererConvention: (data) =>
    client.post('/api/v1/conventions/generer', data),
  getConvention: (inscriptionId) =>
    client.get(`/api/v1/conventions/${inscriptionId}`),

  // ── Rapports & Attestations ──────────────────────────────────
  genererAttestation: (inscriptionId) =>
    client.post(`/api/v1/rapports/${inscriptionId}/attestation`),
  getRapports: (inscriptionId) =>
    client.get(`/api/v1/rapports/${inscriptionId}`),

  // ── Notifications ────────────────────────────────────────────
  getNotifications: (params) =>
    client.get('/api/v1/notifications/', { params }),
  compterNonLues: () =>
    client.get('/api/v1/notifications/non-lues/count'),
  lireNotification: (id) =>
    client.patch(`/api/v1/notifications/${id}/lire`),
  toutLire: () =>
    client.patch('/api/v1/notifications/tout-lire'),
  envoyerGroupe: (data) =>
    client.post('/api/v1/notifications/envoyer-groupe', data),

  // ── Journal d'audit ──────────────────────────────────────────
  getJournalAudit: (params) =>
    client.get('/api/v1/audit/', { params }),
  getJournalDetail: (id) =>
    client.get(`/api/v1/audit/${id}`),
  getJournalByUtilisateur: (userId, params) =>
    client.get(`/api/v1/audit/utilisateur/${userId}`, { params }),
  getJournalByEnregistrement: (table, id) =>
    client.get(`/api/v1/audit/enregistrement/${table}/${id}`),
  getStatsActions: () =>
    client.get('/api/v1/audit/stats/actions'),
}

export default adminService
