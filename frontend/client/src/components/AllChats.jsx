import React, {useContext} from 'react'
import ChatWidget from './ChatWidget'
import CustomScroll from './UI/CustomScroll'
import './AllChats.css'
import { useChatContext } from '../ChatContextProvider'
// import { useChatContext } from '../ChatContext'

const AllChats = () => {
  // console.log(useChatContext())
  const {chats}=useChatContext()
  return (
    <div className='chatsWrapper'>
      <CustomScroll className='chatsScrollbar'>
        <div className='chatsBox'>
          {Object.values(chats).map((chatInfo) => {
            return <ChatWidget chatInfo={chatInfo}></ChatWidget>
          })}
        </div>
      </CustomScroll>
    </div>
  )
}

export default AllChats
