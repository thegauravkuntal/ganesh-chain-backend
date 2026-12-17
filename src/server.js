import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import connectDB from './config/db.js'
import itemRoutes from './routes/item.routes.js'
import enquiryRoutes from './routes/enquiry.routes.js'

const app = express()
const PORT = process.env.PORT || 5000

// Middlewares
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  }),
)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Ganesh Chain Machine API is running',
    time: new Date().toISOString(),
  })
})

// Routes
app.use('/api/items', itemRoutes)
app.use('/api/enquiries', enquiryRoutes)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

// Global error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({
    message: err.message || 'Internal server error',
  })
})

const start = () => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
  })
  connectDB()
}

start()
