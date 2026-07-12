import React from 'react'
import style from './MessageMenu.module.css'
import { emitSocket } from '../api/sockets/sockets'
const MessageMenu = ({isVisible,xRelativePos,yRelativePos, deleteFunc,editFunc}) => {
  const visibility=isVisible ? "visible" : "hidden"
  return (
    <div style={{top: `${yRelativePos}px`, left: `${xRelativePos}px`, visibility: `${visibility}`}} className={style.redBox}>
      <div onClick={deleteFunc} className={style.button}>Delete Message</div>
      <div onClick={editFunc} className={style.button}>Edit Message</div>
    </div>
  )
}

export default MessageMenu
