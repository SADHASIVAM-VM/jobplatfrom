const express = require('express');
const userRouter = express.Router();
const userController = require("../controllers/UserController")

userRouter.get('/', userController.getUsers )
userRouter.get('/:user_id', userController.getSingleUser)
userRouter.post('/', userController.createUser)
userRouter.delete('/:user_id', userController.deleteUser)

module.exports = userRouter