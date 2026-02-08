import express from 'express'
import dotenv from 'dotenv'
// @ts-ignore
import { errorHandler } from './middlewares/errorHandler'
//@ts-ignore
import protectedRoutes from './routes/protected.route'


dotenv.config()

const app = express()

// Parse JSON request body
app.use(express.json())

// Routes
app.use('/api', protectedRoutes)

// Global error handler (ALWAYS LAST)
app.use(errorHandler);

export default app;
