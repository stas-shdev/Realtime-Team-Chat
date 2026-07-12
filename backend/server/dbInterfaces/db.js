const {Pool}=require('pg')
require("dotenv").config()

const db=new Pool({
  user: process.env.POSTGRES_USER,
  host: 'localhost',
  database: 'messengerdatabase',
  password: process.env.POSTGRES_PASSWORD,
  port: 5432,
})

module.exports=db