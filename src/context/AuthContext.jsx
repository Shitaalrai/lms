import { createContext, useState } from 'react'



const AuthContext = createContext()

const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem('user')) || null
  })

  const [token, setToken] = useState(() => {
    return localStorage.getItem('access_token') || ''
  })

  const login = (user, token) => {
    if (!user || !token?.access_token || !token?.refresh_token) return

    localStorage.setItem('access_token', token.access_token)
    localStorage.setItem('refresh_token', token.refresh_token)
    localStorage.setItem('user', JSON.stringify(user))

    setUser(user)
    setToken(token.access_token)
  }

  const logout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')

    setUser(null)
    setToken('')
  }

  const updateUser = (updatedUser) => {
    if (!updatedUser) return
    localStorage.setItem('user', JSON.stringify(updatedUser))
    setUser(updatedUser)
  }
  return (
    <AuthContext.Provider value={{ user, token, login, logout,updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthContext, AuthContextProvider }
