import React, { useState } from 'react'
import Textarea from './UI/Textarea'
import './SendMessageBlock.css'
import useMessages from '../hooks/useMessages'
import { useParams } from 'react-router-dom'
const SendMessageBlock = ({sendMessage}) => {
  const [writtenMessage,setWrittenMessage]=useState('')

  return (
    <div className='sendMessageWrap'>
        <div className='sendMessage'>
          <Textarea placeholder='Hello' value={writtenMessage} onChange={(e)=>{setWrittenMessage(e.target.value)}}></Textarea>
        </div>
        <button className='sendMessageButton' onClick={()=>{sendMessage(writtenMessage); setWrittenMessage('')}}>send</button>
    </div>
  )
}

export default SendMessageBlock
