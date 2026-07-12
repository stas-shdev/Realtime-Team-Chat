import React, { useRef, useState } from 'react'
import style from './Textarea.module.css'
const Textarea = (props) => {
  const ref=useRef()
  const changeHeight=()=>{
    if (!ref.current) return;
    ref.current.style.height='auto'
  }
  return (
    <textarea ref={ref} className={style.customTextarea} {...props}></textarea>
  )
}
export default Textarea
