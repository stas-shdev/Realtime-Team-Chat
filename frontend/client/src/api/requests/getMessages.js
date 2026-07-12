import api from "../API";

const getMessages=async (chatId,lastId)=>{
  return await api.get(`/data/messages/${chatId}/?lastId=${lastId??''}&limit=50`)
}

export default getMessages