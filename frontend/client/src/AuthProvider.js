import { createContext, useState, useContext } from "react"
import { isTokenValid, subscribeTokenChange } from "./api/tokenStore"

const AuthContext=createContext("")

const AuthProvider = ({children}) => {
  const [authToken,setAuthToken]=useState('')
  subscribeTokenChange((token)=>{
    setAuthToken(token)
  })
  return (
    <AuthContext.Provider value={{authToken}}>
      {children}
    </AuthContext.Provider>
  )
}

const useAuth=()=> useContext(AuthContext)
export {useAuth}
export default AuthProvider
