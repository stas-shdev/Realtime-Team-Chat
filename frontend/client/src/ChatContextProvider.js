import { createContext, useContext, useState, useEffect, useRef } from 'react'
import { addSocketHandler, emitSocket } from './api/sockets/sockets'
import getChats from './api/requests/getChats'
const ChatContext = createContext('')
const MessageContext = createContext('')
const sendMessageFuncContext = createContext('')
const ChatContextProvider = ({ children }) => {
  const [messages, setMessages] = useState([])
  // const [messages, setMessages] = useState({})
  const lastAction = useRef('paginationLoad')
  const [chats, setChats] = useState({})

  const requestedChats = useRef({})
  const createMsgFunction = (messageId, writerId, writtenText, chatId) => {
    setMessages(prev => ({
      ...prev,
      [chatId]: [...prev[chatId], { messageId: messageId, authorId: writerId, text: writtenText, date: '07.07.2007', status: 'loading' }]
    }))
  }

  const deleteMsgFunc = (chatId, messageId) => {
    emitSocket('deleteMessage1', chatId, messageId)
    setMessages(prev => ({
      ...prev,
      [chatId]: [...prev[chatId].filter(message => message.messageId !== messageId)]
    }))
  }

  const receiveMessage = (chatId, id, text, authorId) => {
    lastAction.current = 'receive'
    createMsgFunction(id, authorId, text, chatId)
  }

  useEffect(() => { addSocketHandler('message', receiveMessage) }, [])
  useEffect(() => { addSocketHandler('deleteMessage', deleteMsgFunc) }, [])

  useEffect(() => {
    (async () => {
      const DBchats = (await getChats()).data
      requestedChats.current = Object.keys(DBchats).reduce((obj, id) => ({ ...obj, [id]: { lastId: '', hasMore: true } }), {})
      setChats(prev => (
        { ...prev, ...DBchats }
      ))
    })()
  }, [])

  return (
    <ChatContext.Provider value={{ chats }}>
      <MessageContext.Provider value={{ messages, setMessages, createMsgFunction, deleteMsgFunc, requestedChats, lastAction }}>
        <sendMessageFuncContext.Provider value={{}}>
          {children}
        </sendMessageFuncContext.Provider>
      </MessageContext.Provider>
    </ChatContext.Provider>
  )
}


const useMessageContext = () => useContext(MessageContext)
const useChatContext = () => useContext(ChatContext)
export default ChatContextProvider
export { useChatContext, useMessageContext }