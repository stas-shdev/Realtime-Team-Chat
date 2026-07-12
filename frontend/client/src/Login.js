// import React from 'react'

import { useState } from "react"
import "./Login.css"
import login from "./api/requests/login"
import registration from "./api/requests/registration"

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  return (
    <div className="loginPage">
      <form onSubmit={(e) => {
        e.preventDefault()
        registration(username,password)
      }}>
        <input autoComplete={"username"} value={username} onChange={(e) => { setUsername(e.target.value) }}></input>
        <input autoComplete={"new-password"} value={password} onChange={(e) => { setPassword(e.target.value) }}></input>
        <button type="submit">registration</button>
      </form>
      <form onSubmit={(e) => {
        e.preventDefault()
        login(username,password)
      }}>
        <input autoComplete="username" name="username" value={username} onChange={(e) => { setUsername(e.target.value) }}></input>
        <input autoComplete="current-password" name="password" value={password} onChange={(e) => { setPassword(e.target.value) }}></input>
        <button type="submit">login</button>
      </form>
    </div>
  )
}

export default Login
