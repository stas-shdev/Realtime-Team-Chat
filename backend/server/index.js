const express=require("express")
const cors = require("cors")
const accountRouter=require('./routers/account-router')
const dataRouter=require("./routers/data-router.js")
require('./sockets/socket.js')


console.log('ready for use')
// io.on('connection',(socket)=>{
//   socket.on('message1',(text)=>{
//     console.log(text)
//     io.emit('message',text)
//   })
// })
const app=express()
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200
}))
app.use(express.json())
app.use("/account",accountRouter)
app.use("/data",dataRouter)
app.listen(5000,()=>{
  console.log("ready")
})
