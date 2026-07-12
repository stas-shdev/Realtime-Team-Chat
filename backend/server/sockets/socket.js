const deleteMesssage = require('../dbInterfaces/deleteMessage')
const getChatsForSocket = require('../dbInterfaces/getChatsForSocket')
const insertMessage = require('../dbInterfaces/insertMessage')
const { verifyJWT } = require('../utilities/jwtToken')

const io = require('socket.io')(4848, {
  cors: {
    origin: ['http://localhost:3000'],
    methods: ["GET", "POST"]
  }
})

const userconnections = {}

io.use(async (socket, next) => {
  const tokenParse = await verifyJWT(socket.handshake.auth.token)
  if (!tokenParse) {
    next(new Error('401'))
  } else {
    userconnections[tokenParse.userId] = socket.id
    socket.userId = tokenParse.userId
    next()
    setTimeout(() => {
      userconnections[tokenParse.userId] = ''
      socket.disconnect(new Error('401'))
      socket.leaveAll()
    }, tokenParse.exp * 1000 - Date.now())
  }
})

io.on('connection', async (socket) => {
  const userSocketGroups = await getChatsForSocket(socket.userId)
  userSocketGroups.forEach(group => {
    socket.join(group)
  })
  console.log('socketReady')
  socket.on('message1', async (text, chatId, setIdAndStatus) => {
    try {
      const id = await insertMessage(text, chatId, socket.userId)
      console.log(text)
      socket.to(chatId).emit('message', chatId, id, text, socket.userId)
      setIdAndStatus(id, 'sent')
    } catch {
      setIdAndStatus('', 'error')
    }
  })
  socket.on('deleteMessage1', async (chatId, msgId) => {
    try {
      console.log(socket.userId, chatId, msgId)
      await deleteMesssage(socket.userId, chatId, msgId)
      socket.to(chatId).emit('deleteMessage', chatId, msgId)
    } catch (err) {
      console.log('error dlt msg', err)
    }
  })
})

module.exports = io