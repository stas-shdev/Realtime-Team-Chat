const { useContext } = require("react")
const { useChatContext } = require("../ChatContextProvider")


const useChats=(currentChat)=>{
  const {chats}=useChatContext()

  return chats[currentChat]
}

export default useChats