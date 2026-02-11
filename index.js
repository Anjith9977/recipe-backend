require('dotenv').config()
const express = require('express')
const cors = require('cors')
require('./dbConnection/dbConnection')
const router = require('./router/router')

const BSserver = express()
BSserver.use(cors())
BSserver.use(express.json())
BSserver.use(router)

const port = process.env.PORT || 3000

BSserver.listen(port,()=>{
   console.log(`BSserver running in the port ${port}`)
})

BSserver.get('/',(req,res)=>{
      res.send(`<h1>Bserver running in the port ${port}</h1>`)
})