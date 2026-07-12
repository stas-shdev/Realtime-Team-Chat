import { jwtDecode } from "jwt-decode"

let token = ''

const handlers = []

const subscribeTokenChange = (handler) => {
  handlers.push(handler)
  return () => { handlers.filter(func => func !== handler) }
}

const setToken = (newToken) => {
  token = newToken
  handlers.forEach(handler => {
    handler(token)
  })
}

const getToken = () => {
  return token
}

const isTokenValid = (token) => {
  try {
    const decodedToken = jwtDecode(token)
    if (decodedToken && decodedToken.exp*1000 >= Date.now() + 5000) { return decodedToken }
    else { return false }
  } catch {
    return false
  }
}

export { subscribeTokenChange, setToken, getToken, isTokenValid }