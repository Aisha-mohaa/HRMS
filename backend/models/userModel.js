const mongoose = require("mongoose")
const userScherma =new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: Number, required: true },
  email: { type: String, required: true, unique:true },
  password: { type: String, required: true },
  role:{
    type:String,
    enum:["admin", "hr", "employee"],
    default:"employee"

  }
})

module.exports= mongoose.model("User", userScherma)