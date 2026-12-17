import mongoose from 'mongoose'

const connectDB = async () => {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    console.warn('[warn] MONGODB_URI is not set. Check your .env file.')
    return
  }

  try {
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
    console.log(`[ok] MongoDB connected: ${conn.connection.host}`)
  } catch (error) {
    console.error(`[error] MongoDB connection error: ${error.message}`)
    console.error('        Server will keep running, but database routes will fail.')
  }
}

export default connectDB
