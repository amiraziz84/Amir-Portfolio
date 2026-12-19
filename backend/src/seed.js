require('dotenv').config()

const mongoose = require('mongoose')
const connectDB = require('./config/db')
const Experience = require('./models/Experience')
const Portfolio = require('./models/Portfolio')
const Project = require('./models/Project')
const Service = require('./models/Service')
const Skill = require('./models/Skill')

const profile = {
  key: 'main',
  firstName: 'Muhammad',
  lastName: 'Amir Aziz',
  role: 'MERN Stack Developer',
  heroDescription: 'I build scalable web applications and create useful digital experiences.',
  aboutDescription: 'I am a MERN Stack Developer with a strong passion for modern web technologies. I love turning ideas into powerful and user-friendly web applications.',
  profileImage: 'about-profile',
  heroImage: 'hero-portrait',
  resumeUrl: '/Muhammad_Amir_Aziz_Resume.pdf',
  stats: [
    { value: '2+', label: 'Years Experience' },
    { value: '10+', label: 'Projects Completed' },
    { value: '100%', label: 'Client Satisfaction' },
  ],
  journey: [
    { period: '2020 – 2024', title: 'BS Software Engineering', detail: 'University of Okara', order: 1 },
    { period: '2012 – 2016', title: 'DAE Electrical', detail: 'Technical Education', order: 2 },
    { period: '2025 – Present', title: 'MERN Stack Developer', detail: 'Full-Stack Web Development', order: 3 },
  ],
  whatIDo: [
    'Web Development',
    'API Development',
    'Database Design',
    'Performance Optimization',
    'Clean & Scalable Code',
  ],
  experienceDescription: 'My journey in the development field, building real-world solutions.',
  projectsDescription: 'A selection of web projects where I turn ideas into useful, responsive digital experiences.',
  servicesDescription: 'I provide modern and reliable development services to help you build and grow your business.',
  contactDescription: "I'd love to hear from you! Feel free to reach out for collaborations or any queries.",
  learningTitle: 'Always Learning New Technologies',
  learningDescription: 'I keep exploring new tools and frameworks to stay ahead in the tech world.',
  contactDetails: [
    { icon: '✉', title: 'Email', detail: 'amiraziz8454@gmail.com', href: 'mailto:amiraziz8454@gmail.com' },
    { icon: '☎', title: 'Phone', detail: '03059601917', href: 'tel:03059601917' },
    { icon: '⌖', title: 'Location', detail: 'Okara, Pakistan', href: '' },
  ],
  socialLinks: [
    { label: 'GitHub', icon: 'GH', href: 'https://github.com/amiraziz84' },
    { label: 'LinkedIn', icon: 'in', href: 'https://linkedin.com/in/amir-aziz-' },
    { label: 'YouTube', icon: '▶', href: 'https://youtube.com' },
    { label: 'Email', icon: '✉', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=amiraziz8454%40gmail.com' },
  ],
}

const projects = [
  {
    name: 'BookStoreClone',
    category: 'Online Book Store Platform',
    type: 'Full-Stack',
    description: 'An online bookstore experience for browsing and discovering books.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    image: 'bookstore-project-banner',
    imageAlt: 'Bookstore web application project preview',
    githubUrl: 'https://github.com/amiraziz84',
    featured: true,
    order: 1,
  },
  {
    name: 'DevSphere',
    category: 'Developer Community',
    type: 'Full-Stack',
    description: 'A community platform concept built to bring developers together.',
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    image: 'devsphere-project-banner',
    imageAlt: 'DevSphere developer community project preview',
    githubUrl: 'https://github.com/amiraziz84',
    featured: true,
    order: 2,
  },
  {
    name: 'Bilawal Electronics',
    category: 'Electronics Store Website',
    type: 'E-commerce',
    description: 'An electronics storefront showcasing products in a clean, modern layout.',
    technologies: ['React', 'Tailwind CSS', 'JavaScript'],
    image: 'bilawal-project-banner',
    imageAlt: 'Bilawal Electronics website project preview',
    githubUrl: 'https://github.com/amiraziz84',
    featured: true,
    order: 3,
  },
]

const experiences = [
  {
    period: '15 Sep 2025 – 02 Feb 2026',
    role: 'Backend Developer',
    organization: 'Vordx Technologies',
    description: 'Developed and deployed scalable APIs using Node.js, PostgreSQL, and TypeScript with Prisma.',
    mark: 'V',
    markStyle: 'text-cyan-100',
    order: 1,
  },
  {
    period: '2020 – 2024',
    role: 'BS Software Engineering',
    organization: 'University of Okara',
    description: '',
    mark: 'UO',
    markStyle: 'text-amber-300',
    order: 2,
  },
]

const services = [
  { title: 'Web Development', icon: '▣', description: 'Modern & Responsive Web Apps', order: 1 },
  { title: 'API Development', icon: '↗', description: 'Scalable & Secure APIs', order: 2 },
  { title: 'UI/UX Integration', icon: '▯', description: 'Pixel Perfect Design', order: 3 },
  { title: 'Database Solutions', icon: '◈', description: 'Efficient Database Design', order: 4 },
  { title: 'SEO Optimization', icon: '⌕', description: 'Boost Your Visibility', order: 5 },
  { title: 'Maintenance & Support', icon: '⚙', description: 'Ongoing Support', order: 6 },
]

const skills = [
  ['React.js', 'tech-react-js', 'Main'],
  ['Next.js', 'tech-next-js', 'Main'],
  ['Node.js', 'tech-node-js', 'Main'],
  ['Express.js', 'tech-express-js', 'Main'],
  ['TypeScript', 'tech-typescript', 'Main'],
  ['MongoDB', 'tech-mongodb', 'Main'],
  ['PostgreSQL', 'tech-postgresql', 'Main'],
  ['NestJS', 'tech-nestjs', 'Main'],
  ['Tailwind CSS', 'tech-tailwind-css', 'Main'],
  ['Prisma', 'tech-prisma', 'Main'],
  ['JavaScript', '', 'Additional'],
  ['HTML', '', 'Additional'],
  ['CSS', '', 'Additional'],
  ['Git', '', 'Additional'],
  ['GitHub', '', 'Additional'],
  ['Postman', '', 'Additional'],
  ['Docker', '', 'Additional'],
  ['Redis', '', 'Additional'],
  ['AWS', '', 'Additional'],
  ['Linux', '', 'Additional'],
  ['Problem Solving', '', 'Additional'],
].map(([name, image, category], index) => ({ name, image, category, order: index + 1 }))

async function upsertRecords(Model, records, key) {
  await Promise.all(
    records.map((record) =>
      Model.findOneAndUpdate(
        { [key]: record[key] },
        { $set: record },
        { upsert: true, runValidators: true, setDefaultsOnInsert: true }
      )
    )
  )
}

async function seed() {
  await connectDB()
  await Portfolio.findOneAndUpdate(
    { key: profile.key },
    { $set: profile },
    { upsert: true, runValidators: true, setDefaultsOnInsert: true }
  )
  await Promise.all([
    upsertRecords(Project, projects, 'name'),
    upsertRecords(Experience, experiences, 'organization'),
    upsertRecords(Service, services, 'title'),
    upsertRecords(Skill, skills, 'name'),
  ])
  console.log('Portfolio data seeded successfully')
}

async function runSeed() {
  try {
    await seed()
  } catch (error) {
    console.error('Failed to seed portfolio data:', error)
    process.exitCode = 1
  } finally {
    await mongoose.disconnect()
  }
}

runSeed()
