import { io } from 'socket.io-client'
import { tokenRenewFunc } from '../tokenRenewProcess'
import { getToken } from '../tokenStore'

const socket = io("http://localhost:4848", {
  reconnection: false,
  auth: {
    token: getToken()
  }
})

const handlers = {}


socket.on("disconnect", () => {
  (async () => {
    const newToken = await tokenRenewFunc()
    socket.auth.token = newToken
    socket.connect()
  })()
})

socket.on("connect_error", () => {
  (async () => {
    const newToken = await tokenRenewFunc()
    socket.auth.token = newToken
    socket.connect()
    // socket.io.opts.reconnection = false
  })()
})




const emitSocket = (event, ...params) => {
  socket.emit(event, ...params)
}
const addSocketHandler = (event, handler) => {
  socket.on(event, handler)
}

// Object.keys(handlers).forEach((event) => {
//   socket.on(event, (...params) => {
//     handlers[event].forEach((handler) => {
//       handler(...params)
//     })
//   })
// })

// socket.on('connect', () => {
//   Object.keys(handlers).forEach((event) => {
//     socket.on(event, (...params) => {
//       handlers[event].forEach((handler) => {
//         handler(...params)
//       })
//     })
//   })
// })

// socket.on('message', (text) => { console.log(text) })

export { addSocketHandler, emitSocket }