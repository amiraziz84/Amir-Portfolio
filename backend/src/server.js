require('dotenv').config()

const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const { rateLimit } = require('express-rate-limit')
const connectDB = require('./config/db')
const Contact = require('./models/Contact')
const Experience = require('./models/Experience')
const Portfolio = require('./models/Portfolio')
const Project = require('./models/Project')
const Service = require('./models/Service')
const Skill = require('./models/Skill')
const errorHandler = require('./middleware/errorHandler')

const app = express()

// Vercel proxy ke peeche rate limiter ko sahi IP mile
app.set('trust proxy', 1)

const allowedOrigins = (process.env.FRONTEND_URL || process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean)

// is project ke Vercel preview URLs
const previewRegex = /^https:\/\/amir-portfolio[a-z0-9-]*-web-s-projects-1a9a631a\.vercel\.app$/

app.use(helmet())
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin) || previewRegex.test(origin)) {
        return callback(null, true)
      }

      const error = new Error('This origin is not allowed by CORS')
      error.statusCode = 403
      return callback(error)
    },
  })
)
app.use(express.json({ limit: '10kb' }))
app.use(morgan('dev'))

app.get('/api/health', (req, res) => {
  res.json({ success: true, data: { status: 'ok' } })
})

async function ensureDatabase(req, res, next) {
  try {
    await connectDB()
    next()
  } catch (error) {
    next(error)
  }
}

app.get('/api/portfolio', ensureDatabase, async (req, res, next) => {
  try {
    const [profile, projects, experiences, services, allSkills] = await Promise.all([
      Portfolio.findOne({ key: 'main' }).lean(),
      Project.find().sort({ order: 1, name: 1 }).lean(),
      Experience.find().sort({ order: 1, _id: 1 }).lean(),
      Service.find().sort({ order: 1, title: 1 }).lean(),
      Skill.find().sort({ order: 1, name: 1 }).lean(),
    ])

    if (!profile) {
      const error = new Error('Portfolio data is not set up yet. Run "npm run seed" in the backend folder.')
      error.statusCode = 503
      throw error
    }

    res.json({
      success: true,
      data: {
        profile,
        projects,
        experiences,
        services,
        skills: allSkills.filter((skill) => skill.category === 'Main'),
        additionalSkills: allSkills
          .filter((skill) => skill.category === 'Additional')
          .map((skill) => skill.name),
      },
    })
  } catch (error) {
    next(error)
  }
})

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { success: false, message: 'Too many messages sent. Please try again later.' },
})

app.post('/api/contact', contactLimiter, ensureDatabase, async (req, res, next) => {
  try {
    const { name, email, message } = req.body || {}
    const cleanName = typeof name === 'string' ? name.trim() : ''
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : ''
    const cleanMessage = typeof message === 'string' ? message.trim() : ''

    if (!cleanName || cleanName.length > 100) {
      return res.status(400).json({ success: false, message: 'Name is required and must be 100 characters or fewer.' })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' })
    }

    if (!cleanMessage || cleanMessage.length > 5000) {
      return res.status(400).json({ success: false, message: 'Message is required and must be 5000 characters or fewer.' })
    }

    const contact = await Contact.create({
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
    })

    res.status(201).json({
      success: true,
      data: { id: contact.id, message: 'Your message has been received.' },
    })
  } catch (error) {
    next(error)
  }
})

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API route not found' })
})

app.use(errorHandler)

async function startServer() {
  await connectDB()

  const port = Number(process.env.PORT) || 5000
  app.listen(port, () => {
    console.log(`API server listening on port ${port}`)
  })
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Failed to start API server:', error)
    process.exit(1)
  })
}

module.exports = app