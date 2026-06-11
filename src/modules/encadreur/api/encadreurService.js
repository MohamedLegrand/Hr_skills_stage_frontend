import client from '@/api/client'

const encadreurService = {
  // ── Tableau de bord ──────────────────────────────────────────
  tableauBord: () =>
    client.get('/api/v1/encadreur/tableau-bord'),

  // ── Offres (lecture seule) ────────────────────────────────────
  listeOffres: (params) =>
    client.get('/api/v1/offres-stage/', { params }),
  detailOffre: (id) =>
    client.get(`/api/v1/offres-stage/${id}`),

  // ── Inscription (une seule — ses stagiaires assignés) ─────────
  detailInscription: (id) =>
    client.get(`/api/v1/inscriptions/${id}`),

  // ── Documents ────────────────────────────────────────────────
  getDocuments: (inscriptionId) =>
    client.get(`/api/v1/documents/${inscriptionId}`),
  validerDocument: (documentId) =>
    client.patch(`/api/v1/documents/${documentId}/valider`),
  rejeterDocument: (documentId, data) =>
    client.patch(`/api/v1/documents/${documentId}/rejeter`, data),

  // ── Paiements (lecture seule) ─────────────────────────────────
  getPaiement: (id) =>
    client.get(`/api/v1/paiements/${id}`),
  getPaiementsByInscription: (inscriptionId) =>
    client.get(`/api/v1/paiements/inscription/${inscriptionId}`),

  // ── Présences ────────────────────────────────────────────────
  creerPresence: (data) =>
    client.post('/api/v1/presences/', data),
  getPresences: (inscriptionId) =>
    client.get(`/api/v1/presences/${inscriptionId}`),
  getResumePresences: (inscriptionId) =>
    client.get(`/api/v1/presences/${inscriptionId}/resume`),

  // ── Évaluations ──────────────────────────────────────────────
  creerEvaluation: (data) =>
    client.post('/api/v1/evaluations/', data),
  getEvaluations: (inscriptionId) =>
    client.get(`/api/v1/evaluations/${inscriptionId}`),
  getEvaluationDetail: (id) =>
    client.get(`/api/v1/evaluations/detail/${id}`),
  modifierEvaluation: (id, data) =>
    client.put(`/api/v1/evaluations/${id}`, data),

  // ── Convention (lecture seule) ────────────────────────────────
  getConvention: (inscriptionId) =>
    client.get(`/api/v1/conventions/${inscriptionId}`),

  // ── Rapports (lecture seule) ──────────────────────────────────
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

  // ── Profil ────────────────────────────────────────────────────
  monProfil: () =>
    client.get('/api/v1/utilisateurs/moi'),
  modifierProfil: (data) =>
    client.put('/api/v1/utilisateurs/moi', data),
  changerMotDePasse: (data) =>
    client.put('/api/v1/utilisateurs/moi/mot-de-passe', data),
}

export default encadreurService
