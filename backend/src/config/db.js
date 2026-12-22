const mongoose = require('mongoose')

let connectionPromise

async function connectDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing from environment variables')
  }

  if (mongoose.connection.readyState === 1) {
    return
  }

  if (mongoose.connection.readyState === 0) {
    connectionPromise = null
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGODB_URI)
      .then(() => {
        console.log(`MongoDB connected: ${mongoose.connection.host}`)
      })
      .catch((error) => {
        connectionPromise = null
        throw error
      })
  }

  await connectionPromise
}

module.exports = connectDB
