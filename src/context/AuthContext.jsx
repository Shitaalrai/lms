import { createContext, useState } from 'react'

const AuthContext = createContext()

const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState({
    "id": "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    "username": "trainer",
    "name": "Trainer",
    "email": "trainer@gmail.com",
    "phone_number": "+9779800000000",
    "roles": [
      "TRAINER"
    ],
    "has_trainer_profile": true,
    "avatar": null
  })
  // const [user, setUser] = useState(() => {
  //   return JSON.parse(localStorage.getItem('user')) || null
  // })

  // {
  //   "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzk2NTc2MDYxLCJpYXQiOjE3OTY1NzI0NjEsImp0aSI6ImQwYzFjMmZlYzM5ZDQ0YWJhOWVhZjFhY2EzNWYzNThjIiwidXNlcl9pZCI6ImJiYmJiYmJiLWJiYmItYmJiYi1iYmJiLWJiYmJiYmJiYmJiYiJ9.xhUDb_Jm1WPowhulJIjvPEOw4R6sauMGtyigtSNC6eI",
  //   "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc5OTE2NDQ2MSwiaWF0IjoxNzk2NTcyNDYxLCJqdGkiOiI5ZDU4NDNhZWNiYTk0YzY0OTNhMWNlMGQ3MmJmYTNlMiIsInVzZXJfaWQiOiJiYmJiYmJiYi1iYmJiLWJiYmItYmJiYi1iYmJiYmJiYmJiYmIifQ.9s56isY78sxn6xmntNhj7yMYahJz-7cdPWSrj9V7QB0"
  // }

  const [token, setToken] = useState(() => {
    return localStorage.getItem('token') || ''
  })

  const login = (user, tokens) => {
    if (!user || !tokens?.access_token || !tokens?.refresh_token) return

    localStorage.setItem('access_token', tokens.access_token)
    localStorage.setItem('refresh_token', tokens.refresh_token)
    localStorage.setItem('user', JSON.stringify(user))

    setUser(user)
    setToken(tokens.access_token)
  }
  const logout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')

    setUser(null)
    setToken('')
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthContext, AuthContextProvider }
