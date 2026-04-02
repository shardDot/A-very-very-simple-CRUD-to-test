import express from 'express'
import userRoutes from './routes/userRouters.js'
import { initDB } from './database/initDB.js'

const app = express()
const PORT = 8000

app.use(express.json())
await initDB()

app.use('/users', userRoutes)

app.listen(PORT, () => console.log(`Rodando em ${PORT}`))
