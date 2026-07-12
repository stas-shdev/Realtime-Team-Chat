import api from "../API";


const getChats=async ()=>{
  return await api.get(`/data/chats`)
}

export default getChats