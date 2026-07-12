const db = require("./db")


const deleteMesssage=async (userId, chatId, messageId)=>{
  const result=await db.query('delete from messages where id=$1 and chatId=$2 and exists (select 1 from accountstochats where accountId=$3 and chatId=$2);',[messageId,chatId,userId])
  return (result.rowCount!==0?true:new Error(result))
}

module.exports=deleteMesssage