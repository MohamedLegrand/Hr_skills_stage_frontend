import axios from 'axios'
import useAuthStore from '@/store/authStore'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8000',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

// ── Intercepteur requête — ajoute le JWT ─────────────────────
client.interceptors.request.use(
  (config) => {
    const jeton = useAuthStore.getState().jetonAcces
    if (jeton) {
      config.headers.Authorization = `Bearer ${jeton}`
    }
    return config
  },
  (erreur) => Promise.reject(erreur)
)

// ── Intercepteur réponse — gère l'expiration du JWT ──────────
let enCoursDeRafraichissement = false
let fileAttente = []

const traiterFile = (erreur, jeton = null) => {
  fileAttente.forEach((p) => (erreur ? p.reject(erreur) : p.resolve(jeton)))
  fileAttente = []
}

client.interceptors.response.use(
  (reponse) => reponse,
  async (erreur) => {
    const requeteOriginale = erreur.config

    // Token expiré (401) — tenter le rafraîchissement
    if (
      erreur.response?.status === 401 &&
      !requeteOriginale._reessaye
    ) {
      requeteOriginale._reessaye = true

      if (enCoursDeRafraichissement) {
        // Mettre en file d'attente pendant le rafraîchissement
        return new Promise((resolve, reject) => {
          fileAttente.push({ resolve, reject })
        }).then((jeton) => {
          requeteOriginale.headers.Authorization = `Bearer ${jeton}`
          return client(requeteOriginale)
        })
      }

      enCoursDeRafraichissement = true

      try {
        const { jetonRafraichissement, mettreAJourJeton, deconnecter } =
          useAuthStore.getState()

        if (!jetonRafraichissement) {
          deconnecter()
          window.location.href = '/connexion'
          return Promise.reject(erreur)
        }

        const { data } = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/v1/auth/rafraichissement`,
          { jeton_rafraichissement: jetonRafraichissement }
        )

        const nouveauJeton = data.jeton_acces
        mettreAJourJeton(nouveauJeton)
        traiterFile(null, nouveauJeton)

        requeteOriginale.headers.Authorization = `Bearer ${nouveauJeton}`
        return client(requeteOriginale)
      } catch (erreurRafraich) {
        traiterFile(erreurRafraich, null)
        useAuthStore.getState().deconnecter()
        window.location.href = '/connexion'
        return Promise.reject(erreurRafraich)
      } finally {
        enCoursDeRafraichissement = false
      }
    }

    return Promise.reject(erreur)
  }
)

export default client