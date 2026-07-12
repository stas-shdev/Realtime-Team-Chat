const db = require("./db")

const getChatsForSocket=async (userId)=>{
  try {
    const result = await db.query('select json_agg(chatId) as array from accountstochats where accountid=$1;',[userId])
    return result.rows[0].array
  } catch {
    console.log('smth went wrong')
  }
}

module.exports=getChatsForSocket