const express = require("express")
const cookieParser = require("cookie-parser")
const router = express.Router()
const crypto = require("crypto")
const argon2 = require("argon2")
const createAccountDB = require("../dbInterfaces/registration")
const getHashedPassword = require("../dbInterfaces/getHashedPassword")
const { createJWT, verifyJWT } = require("../utilities/jwtToken")

require("dotenv").config

router.use(cookieParser())

router.post("/registration", async (req, res) => {
  const username = req.body.username.trim()
  const hashedPassword = await argon2.hash(req.body.password.trim(), 12)
  try {
    await createAccountDB(username, hashedPassword)
    res.status(200)
    res.send("Account has been created")
  } catch {
    res.status(400) //ToDo: 409 error cause of failed unique constraint 
    res.send("Error during account creating")
  }
})

router.post("/login", async (req, res) => {
  const username = req.body.username.trim()
  const password = req.body.password.trim()
  const { userId, hashedPassword } = await getHashedPassword(username)
  if (await argon2.verify(hashedPassword, password)) {
    res.cookie("account", createJWT({ userId: userId, tokenType: "refresh" }, "30d"), {
      maxAge: '2592000000',
      httpOnly: true,
      // secure: true
    })
    res.status(200)
    res.send("Successfully login")
  } else {
    res.status(404)
    res.send("Account not found")
  }
})

router.get("/refreshToken", async (req, res) => {
  const accountJWT = req.cookies.account
  const parsedJWT = await verifyJWT(accountJWT)
  // console.log(parsedJWT, accountJWT)
  if (!parsedJWT || parsedJWT.tokenType !== "refresh") {
    res.status(401)
    res.send("Refresh token is not valid")
  } else {
    const accessToken = createJWT({ userId: parsedJWT.userId, tokenType: "access" }, "5m")
    res.status(200)
    res.send(accessToken)
  }
})

module.exports = router