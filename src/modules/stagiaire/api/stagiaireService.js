import client from '@/api/client'

const stagiaireService = {
  tableauBord: () =>
    client.get('/api/v1/stagiaire/tableau-bord'),

  mesInscriptions: () =>
    client.get('/api/v1/inscriptions/mes-inscriptions'),

  detailInscription: (id) =>
    client.get(`/api/v1/inscriptions/${id}`),

  postuler: (offreId) =>
    client.post('/api/v1/inscriptions/', { offre_id: offreId }),

  listeOffres: (params) =>
    client.get('/api/v1/offres-stage/', { params }),

  detailOffre: (id) =>
    client.get(`/api/v1/offres-stage/${id}`),

  mesDocuments: (inscriptionId) =>
    client.get(`/api/v1/documents/${inscriptionId}`),

  deposerDocument: (inscriptionId, typeCode, fichier) => {
    const formData = new FormData()
    formData.append('fichier', fichier)
    return client.post(
      `/api/v1/documents/${inscriptionId}/${typeCode}`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
  },

  initierPaiement: (donnees) =>
    client.post('/api/v1/paiements/initier', donnees),

  detailPaiement: (id) =>
    client.get(`/api/v1/paiements/${id}`),

  historiquePaiements: (inscriptionId) =>
    client.get(`/api/v1/paiements/inscription/${inscriptionId}`),

  mesPresences: (inscriptionId) =>
    client.get(`/api/v1/presences/${inscriptionId}`),

  resumePresences: (inscriptionId) =>
    client.get(`/api/v1/presences/${inscriptionId}/resume`),

  mesEvaluations: (inscriptionId) =>
    client.get(`/api/v1/evaluations/${inscriptionId}`),

  detailEvaluation: (id) =>
    client.get(`/api/v1/evaluations/detail/${id}`),

  maConvention: (inscriptionId) =>
    client.get(`/api/v1/conventions/${inscriptionId}`),

  mesRapports: (inscriptionId) =>
    client.get(`/api/v1/rapports/${inscriptionId}`),

  genererAttestation: (inscriptionId) =>
    client.post(`/api/v1/rapports/${inscriptionId}/attestation`),

  mesNotifications: (nonLuesSeulement = false) =>
    client.get('/api/v1/notifications/', {
      params: { non_lues_seulement: nonLuesSeulement },
    }),

  compterNonLues: () =>
    client.get('/api/v1/notifications/non-lues/count'),

  marquerLu: (id) =>
    client.patch(`/api/v1/notifications/${id}/lire`),

  toutMarquerLu: () =>
    client.patch('/api/v1/notifications/tout-lire'),

  monProfil: () =>
    client.get('/api/v1/utilisateurs/moi'),

  modifierProfil: (donnees) =>
    client.put('/api/v1/utilisateurs/moi', donnees),

  changerMotDePasse: (donnees) =>
    client.put('/api/v1/utilisateurs/moi/mot-de-passe', donnees),
}

export default stagiaireService
