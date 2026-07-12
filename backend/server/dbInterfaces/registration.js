const db = require("./db");
//todo: add error catching
const createAccountDB=async (username, password)=>{
  const id = crypto.randomUUID()
  try {
    await db.query("INSERT INTO accounts (id,username,password) VALUES ($1,$2,$3)",[id,username,password])
    return id
  } catch (err) {
    throw err
  }
}

module.exports=createAccountDB