import React from 'react'
import style from './Chat.module.css'
import { useNavigate } from 'react-router-dom'
const ChatWidget = ({ chatInfo, lastMessage }) => {
  const navigate=useNavigate()
  const setChat=(id)=>{navigate(`/${id}`)}
  return (
    <div className={style.chatWidget} onClick={()=>{setChat(chatInfo.chatId)}}>
      <div className={style.imageBox}>
        <img className={style.image} src={chatInfo.chatImage} />
      </div>
      <div className={style.contentBox}>
        <div className={style.usernameText}>{chatInfo.chatName}</div>
        <div className={style.lastMessageText}>{lastMessage?.text??': Write your first message'}</div>
      </div>
    </div>
  )
}

export default ChatWidget
