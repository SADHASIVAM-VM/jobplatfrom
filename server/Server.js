const express = require('express')
const dbConnect = require('./config/Dbconncetions')
const dotenv = require('dotenv')
const jobRouter = require('./routes/Job')
const userRouter = require('./routes/Users')
const FavRouter = require('./routes/Favourite')
const ApplicationRouter = require('./routes/Applications')
const app = express()
dotenv.config()


app.use(express.json())
app.get('/',(req,res)=>{
    res.send("welcome to hireone....")
})
app.use('/user', userRouter)
app.use('/jobs', jobRouter)
app.use('/favourite', FavRouter)
app.use('/application', ApplicationRouter)

dbConnect()

const PORT = 3000;
app.listen(PORT,()=>{
    console.log("server is running...")
})