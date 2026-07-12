import React from 'react'
import style from './ChooseChat.module.css'
const ChooseChat = ({children}) => {
  return (
    <div className={style.chooseChat}>
      <div className={style.textBlock}>
        <h2>{children}</h2>
      </div>
    </div>
  )
}

export default ChooseChat
