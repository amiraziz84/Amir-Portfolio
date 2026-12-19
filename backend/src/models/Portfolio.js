const mongoose = require('mongoose')

const statSchema = new mongoose.Schema(
  {
    value: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
  },
  { _id: false }
)

const journeySchema = new mongoose.Schema(
  {
    period: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    detail: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
  },
  { _id: false }
)

const contactDetailSchema = new mongoose.Schema(
  {
    icon: { type: String, default: '' },
    title: { type: String, required: true, trim: true },
    detail: { type: String, required: true, trim: true },
    href: { type: String, default: '' },
  },
  { _id: false }
)

const socialLinkSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    icon: { type: String, required: true, trim: true },
    href: { type: String, required: true, trim: true },
  },
  { _id: false }
)

const portfolioSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'main' },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    heroDescription: { type: String, required: true, trim: true },
    aboutDescription: { type: String, required: true, trim: true },
    profileImage: { type: String, default: '' },
    heroImage: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    stats: { type: [statSchema], default: [] },
    journey: { type: [journeySchema], default: [] },
    whatIDo: { type: [String], default: [] },
    experienceDescription: { type: String, default: '' },
    projectsDescription: { type: String, default: '' },
    servicesDescription: { type: String, default: '' },
    contactDescription: { type: String, default: '' },
    learningTitle: { type: String, default: '' },
    learningDescription: { type: String, default: '' },
    contactDetails: { type: [contactDetailSchema], default: [] },
    socialLinks: { type: [socialLinkSchema], default: [] },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Portfolio', portfolioSchema)
