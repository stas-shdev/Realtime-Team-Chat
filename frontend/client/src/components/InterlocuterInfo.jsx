import React from 'react'
import style from './InterlocuterInfo.module.css'
import { useChatContext } from '../ChatContextProvider'
import { useNavigate, useParams } from 'react-router-dom';
import useChats from '../hooks/useChats';
const InterlocuterInfo = ({}) => {
  const currentChat=useParams().currentChat
  const currentChatInfo=useChats(currentChat)
  // console.log(currentChatInfo)
  return (
    <div className={style.interlocuterInfo}>
      <div className={style.interlocuterInfo_imageBox}>
        {/* <img src={photo}></img> */}
      </div>
      <div className={style.interlocuterInfo_text}>
        <h2>{(currentChatInfo?.chatName)??"stas"}</h2>
      </div>
      
    </div>
  )
}

export default InterlocuterInfo
