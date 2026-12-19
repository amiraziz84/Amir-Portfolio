const mongoose = require('mongoose')

const experienceSchema = new mongoose.Schema(
  {
    period: { type: String, required: true },
    role: { type: String, required: true },
    organization: { type: String, required: true },
    description: { type: String, default: '' },
    mark: { type: String, default: '' },
    markStyle: { type: String, default: 'text-cyan-100' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Experience', experienceSchema)
