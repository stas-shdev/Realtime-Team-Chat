import React from 'react'
import './Message.css'
import { useAuth } from '../AuthProvider'
import { isTokenValid } from '../api/tokenStore'

const Message = ({ id, user, text, date }) => {
  const {authToken} = useAuth()
  return (
    <div className='messageWrapper'>
      <div data-id={id} className={isTokenValid(authToken).userId==user?'ownerUserMsg':'otherUserMsg'}>{text}</div>
    </div>
  )
}

export default Message
