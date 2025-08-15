const express = require('express');
const router =express.Router()

const userController = require('../controller/authController')


router.post("/signin",userController.signup)
router.post("/login",userController.login)
router.get("/getplatform",userController.getPlatform)

module.exports=router