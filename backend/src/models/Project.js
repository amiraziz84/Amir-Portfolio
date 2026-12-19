const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    type: { type: String, enum: ['Full-Stack', 'E-commerce', 'Frontend', 'Other'], default: 'Other' },
    description: { type: String, required: true },
    technologies: [{ type: String, trim: true }],
    image: { type: String, default: '' },
    imageAlt: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Project', projectSchema)
