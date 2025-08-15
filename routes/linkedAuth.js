const express = require("express")

const linkedinController = require("../controller/linkedinController")
const linkedAuth = express()

linkedAuth.get("/callback",linkedinController.callbackHandle)

module.exports=linkedAuth