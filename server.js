import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"





import authRouter from "./routes/authRouter.js"

import userRouter from "./routes/userRouter.js"

import ministryRouter from "./routes/ministryRouter.js"

dotenv.config()

const app = express()
const PORT = 3001

app.use(express.json())

app.use("/auth", authRouter),
app.use("/users", userRouter),
app.use("/ministry", ministryRouter)

const startServer = async () => {

    try{
        await connectDB()

        app.listen(PORT, () => {
            console.log("Servidor rodando na porta: ", PORT)
        })
    } catch (error) {
        console.log("Erro ao iniciar o servidor: ", error.message)
    }
}

startServer()