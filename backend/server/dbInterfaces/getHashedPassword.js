const db = require("./db")

module.exports=getHashedPassword=async (username)=>{
  const responseDB= await db.query("SELECT id, password from accounts WHERE username = $1",[username])
  return {userId: responseDB.rows[0].id, hashedPassword: responseDB.rows[0].password??''}
}