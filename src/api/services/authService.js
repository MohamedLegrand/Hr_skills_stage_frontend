import client from '@/api/client'

const authService = {

  // POST /api/v1/auth/connexion
  connexion: (donnees) =>
    client.post('/api/v1/auth/connexion', donnees),

  // POST /api/v1/auth/inscription
  inscription: (donnees) =>
    client.post('/api/v1/auth/inscription', donnees),

  // POST /api/v1/auth/deconnexion
  deconnexion: () =>
    client.post('/api/v1/auth/deconnexion'),

  // POST /api/v1/auth/mot-de-passe-oublie
  motDePasseOublie: (courriel) =>
    client.post('/api/v1/auth/mot-de-passe-oublie', { courriel }),

  // POST /api/v1/auth/reinitialiser-mdp
  reinitialiserMDP: (donnees) =>
    client.post('/api/v1/auth/reinitialiser-mdp', donnees),

  // GET /api/v1/auth/verifier-token/:token
  verifierToken: (token) =>
    client.get(`/api/v1/auth/verifier-token/${token}`),
}

export default authService