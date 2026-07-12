const db = require("./db");
const {v7}=require('uuid')
const insertMessage=async (text, chatId, writerId)=>{
  try {
    const id=v7()
    await db.query('insert into messages (id, text, chatId, writerId, created_at) select $1,$2,$3,$4,$5 where exists(select 1 from accountstochats where chatid=$3 and accountid=$4);',[id, text,chatId,writerId,Date.now()])
    return id
    // return true
  } catch (err) {
    console.log(err)
    throw err
  }
}

module.exports=insertMessage