const { verifyJWT } = require("../utilities/jwtToken")


const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization
  const parsedToken = await verifyJWT(token.split(' ')[1])
  // console.log(parsedToken, req.originalUrl)
  if (!parsedToken || parsedToken.tokenType !== 'access') {
    res.status(401)
    res.send("unauthorized")
  } else {
    req.accountId=parsedToken.userId
    next()
  }
}

module.exports = authMiddleware