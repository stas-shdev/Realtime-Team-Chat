const jwt = require('jsonwebtoken')

const createJWT=(token, expireTime)=>{
  return jwt.sign(token,process.env.JWT_SECRET,{expiresIn: expireTime})
}
const verifyJWT=(token)=>{
  try {
    const readyJWT=jwt.verify(token,process.env.JWT_SECRET)
    return readyJWT
  } catch (err) {
    return false
  }
}

module.exports={createJWT,verifyJWT}