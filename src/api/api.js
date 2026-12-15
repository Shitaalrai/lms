import axios from 'axios'
import createAuthRefreshInterceptor from 'axios-auth-refresh'

const ACCESS_TOKEN_KEY = 'access_token'
const REFRESH_TOKEN_KEY = 'refresh_token'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

let isRedirectingToAuth = false

const redirectToAuth = () => {
  localStorage.removeItem('user')
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)

  if (isRedirectingToAuth || window.location.pathname === '/auth') return
  isRedirectingToAuth = true
  window.location.href = '/auth'
}

createAuthRefreshInterceptor(
  api,
  async () => {
    try {
      const refresh = localStorage.getItem(REFRESH_TOKEN_KEY)
      if (!refresh) throw new Error('No refresh token available')

      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/token/refresh/`,
        { refresh },
      )

      localStorage.setItem(ACCESS_TOKEN_KEY, data.access)
      if (data.refresh) localStorage.setItem(REFRESH_TOKEN_KEY, data.refresh)
    } catch (err) {
      redirectToAuth()
      throw err
    }
  },
  {
   
    deduplicateRefresh: false,
    shouldRefresh: (error) =>
      error.response?.status === 401 &&
      !/\/api\/auth\//.test(error.config?.url ?? ''),
  },
)

export default api
