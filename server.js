import { setServers } from "node:dns/promises"

setServers([
    "1.1.1.1",
    "8.8.8.8"
])

import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import cors from "cors"

import authRouter from "./routes/authRouter.js"
import userRouter from "./routes/userRouter.js"
import ministryRouter from "./routes/ministryRouter.js"
import eventsRouter from "./routes/eventRouter.js"
import favoriteRouter from "./routes/favoriteRouter.js"
import categoryRouter from "./routes/categoryRouter.js"

dotenv.config()

const app = express()
const PORT = 3000

app.user(cors())
app.use(express.json())

app.use("/auth", authRouter)
app.use("/users", userRouter)
app.use("/ministry", ministryRouter)
app.use("/events", eventsRouter)
app.use("/favorites", favoriteRouter)
app.use("/categories", categoryRouter)

const startServer = async () => {
    try {
        await connectDB()

        app.listen(PORT, () => {
            console.log("Servidor rodando na porta:", PORT)
        })

    } catch (error) {
        console.log("Erro ao iniciar o servidor:", error.message)
    }
}

startServer()