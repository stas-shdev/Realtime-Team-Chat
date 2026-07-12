import api from "./API";
import { getToken, isTokenValid, setToken } from "./tokenStore";

const refreshToken = async () => {
  const res = await api.get("/account/refreshToken")
  return res.data
  //todo: think about name cause it changes access token(but refresh it)
  //todo: error catching on refresh
}


let tokenRenewPromise = null

const tokenRenewFunc = () => {
  if (tokenRenewPromise) {return tokenRenewPromise}
  if (isTokenValid(getToken())) {return Promise.resolve(getToken())}
  tokenRenewPromise = (async () => {
    try {
      const updatedToken = await refreshToken()
      setToken(updatedToken)
      return updatedToken
    } catch (err) {
      console.error(err)
      throw err
    } finally {
      tokenRenewPromise = null
    }
  })()
  return tokenRenewPromise
}

export { tokenRenewFunc }