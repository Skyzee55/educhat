import express from "express";
import dotenv from 'dotenv'
import connectDB from "./lib/db.js";
import authRoute from './routes/authRoute.js'
import messageRoute from './routes/messageRoute.js'

dotenv.config()
const app = express()
const PORT = process.env.PORT


app.get('/', (req,res) => {
    res.send('API Edu Chat Working')
})

app.use("/api/auth", authRoute)
app.use("/api/messages", messageRoute)

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server Running in ${PORT}`)
    })
})



