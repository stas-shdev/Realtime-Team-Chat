import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import "./AllMessages.css"
import Message from './Message'
import CustomScroll from './UI/CustomScroll'
import MessageMenu from './MessageMenu'
import { emitSocket } from '../api/sockets/sockets'
import EventEmitter from "events"
import useMessagesScroll from '../hooks/useMessagesScroll'
import useMessageMenu from '../hooks/useMessagesMenu'
import useMessages from '../hooks/useMessages'
import { useParams } from 'react-router-dom'
const event = new EventEmitter()

const AllMessages = ({messages,lastAction,deleteMessage, getMessagesIfHavent}) => {
  console.log("start allMessages")
  // const { currentChatMessages, _, deleteMessage, getMessagesIfHavent } = useMessages(useParams().currentChat)
  const { scrollBlock, scrollBlockChild, handleScroll } = useMessagesScroll(lastAction, messages, getMessagesIfHavent)
  const targetMessageId = useRef('')
  const { xPos, yPos, isMenuVisible, setMenuVisibility, onContextFunc } = useMessageMenu(targetMessageId)

  return (
    <div onClick={() => { setMenuVisibility(false) }} onContextMenu={onContextFunc} className='allMessages'>
      <MessageMenu
        isVisible={isMenuVisible}
        xRelativePos={xPos}
        yRelativePos={yPos}
        deleteFunc={() => { deleteMessage(targetMessageId.current) }}
        editFunc={() => { console.log(scrollBlock.current.getScrollElement()) }}>
      </MessageMenu>
      <CustomScroll ref={scrollBlock} onScrollCapture={(e) => { handleScroll() }}>
        <div ref={scrollBlockChild} className='messages-box'>
          {messages.map(message => {
              return <Message key={message.messageId} id={message.messageId} user={message.authorId} text={message.text} date={message.date}></Message>
            })}
        </div>
      </CustomScroll>
    </div>
  )
}

export default AllMessages
