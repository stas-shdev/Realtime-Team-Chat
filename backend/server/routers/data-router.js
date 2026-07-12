const express = require("express")
const getMessages = require("../dbInterfaces/data")
const authMiddleware = require("../middlewares/auth-middleware")
const getChats = require("../dbInterfaces/getChats")
const router = express.Router()

router.use(authMiddleware)

router.get("/messages/:chatId/", async (req, res) => {
  const { chatId } = req.params
  const { lastId, limit } = req.query
  try {
    const allMessages = await getMessages(req.accountId, chatId, lastId||undefined, Number(limit) + 1)
    const pagination = { hasMore: allMessages.ids.length==Number(limit)+1, lastId: null}
    if (pagination.hasMore) {
      const restMsgs=allMessages.messages.filter(el=>el.messageId!==allMessages.ids.at(-1) )
      allMessages.messages=restMsgs
      allMessages.ids.pop()
    }
    pagination.lastId=allMessages.ids.at(-1)
    allMessages.messages=allMessages.messages.reverse()
    res.send({messagesData:allMessages, pagination: pagination})
  } catch (err) {
    // console.log(err)
    res.status(404)
    res.send({messagesData:{}, pagination: { hasMore: false, lastId: null}})
  }
})

router.get("/chats", async (req, res) => {
  const allChats = await getChats(req.accountId)
  res.send(allChats)
})

module.exports = router