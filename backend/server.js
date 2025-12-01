const mongoose = require("mongoose")
const express = require("express")
const app = express()
const cors = require("cors")
require("dotenv").config()
const Port = process.env.Port;

app.use(express.json())
app.use(cors())

mongoose.connect(process.env.DB_Url).then(()=> console.log("success connection"))
.catch((err)=> console.log("mongoose connection err", err))

app.listen(Port, ()=> console.log("server is runnig"))