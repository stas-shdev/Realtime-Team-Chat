import axios from "axios"
import { getToken, setToken, subscribeTokenChange } from "./tokenStore"
import {tokenRenewFunc} from "./tokenRenewProcess"

const api = axios.create({
  headers: { 'Authorization': 'Bearer ' + getToken() },
  baseURL: 'http://localhost:5000',
  withCredentials: true
})

const updateAuthHeader = (request, token) => {
  api.defaults.headers.Authorization = 'Bearer ' + token
  request.headers.Authorization = 'Bearer ' + token
}



api.interceptors.request.use((config) => {
  config.headers["Authorization"] = 'Bearer ' + getToken()
  return config
})

api.interceptors.response.use(
  request => request,
  async (error) => {
    const lastRequest = error.config;
    if (error.response.status === 401 && !lastRequest.retrying) {
      lastRequest.retrying = true;
      const newToken=await tokenRenewFunc()
      updateAuthHeader(lastRequest,newToken)
      return api(lastRequest)
    } else if (error.response.status !== 401 || lastRequest.retrying) {
      throw error
    }
  })

export default api;
