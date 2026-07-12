// import { useState, useContext, useRef } from "react"
import { useMessageContext } from "../ChatContextProvider.js"
import { useAuth } from "../AuthProvider"
import { emitSocket } from "../api/sockets/sockets"
import { isTokenValid } from "../api/tokenStore"
import getMessages from "../api/requests/getMessages.js"
import { useParams } from "react-router-dom"
const useMessages = (currentChat) => {
  const {authToken}=useAuth()
  const { messages, setMessages,createMsgFunction,deleteMsgFunc,requestedChats,lastAction } = useMessageContext()
  // console.log(useMessageContext())
  // console.log(messages)
  const currentChatMessages = (messages?.[currentChat])??[]
  const setIdAndStatus = (oldId, chatId, newId, status) => {
    setMessages(prev => ({
      ...prev,
      [chatId]:[...prev[chatId].map(msg=>msg.id!==oldId?msg:{...msg, id: newId})]
    })
  )}
  
  const sendMessage = (message) => {
    const chat = currentChat
    const temporaryId = crypto.randomUUID()
    lastAction.current="send"
    createMsgFunction(temporaryId, isTokenValid(authToken)?.userId, message, chat)
    emitSocket('message1', message, chat, (newId, status) => { setIdAndStatus(temporaryId, chat, newId, status) })
  }

  const deleteMessage = (id) => {
    deleteMsgFunc(currentChat,id)
  }

  const getMessagesIfHavent = async () => {
  if (currentChat && requestedChats.current[currentChat]?.hasMore) {
    try {
      const { messagesData, pagination } = (await getMessages(currentChat, requestedChats.current[currentChat].lastId)).data
      requestedChats.current={...requestedChats.current, [currentChat]: pagination}
      const {messages, ids}=messagesData
      setMessages(prev => ({
        ...prev,
        [currentChat]:[...messages??[],...prev[currentChat]??[]]
      }))
    } catch (err) {
      console.log(err)
    }
  } else {
    console.log(currentChat , requestedChats.current[currentChat].hasMore)
  }
}
  return { currentChatMessages, sendMessage, deleteMessage, getMessagesIfHavent, lastAction}
}
export default useMessages