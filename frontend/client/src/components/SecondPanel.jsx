import React, { useRef } from 'react'
import useMessages from '../hooks/useMessages'
import { useParams } from 'react-router-dom'
import AllMessages from './AllMessages';
import SendMessageBlock from './SendMessageBlock';
import InterlocuterInfo from './InterlocuterInfo';

const SecondPanel = () => {
  const { currentChatMessages, sendMessage, deleteMessage, getMessagesIfHavent, lastAction} = useMessages(useParams().currentChat)
  return (
    <div>
      <InterlocuterInfo></InterlocuterInfo>
      <AllMessages messages={currentChatMessages} lastAction={lastAction} deleteMessage={deleteMessage} getMessagesIfHavent={getMessagesIfHavent}></AllMessages>
      <SendMessageBlock sendMessage={sendMessage}></SendMessageBlock>
    </div>
  )
}

export default SecondPanel
