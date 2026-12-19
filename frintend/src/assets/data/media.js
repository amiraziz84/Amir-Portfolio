import aboutProfile from '../images/02_about_profile.png'
import bookstoreBanner from '../images/04_bookstore_project_banner.png'
import devsphereBanner from '../images/05_devsphere_project_banner.png'
import bilawalBanner from '../images/06_bilawal_electronics_project_banner.png'
import expressImage from '../images/tech_express_js.png'
import mongodbImage from '../images/tech_mongodb.png'
import nestjsImage from '../images/tech_nestjs.png'
import nextImage from '../images/tech_next_js.png'
import nodeImage from '../images/tech_node_js.png'
import postgresqlImage from '../images/tech_postgresql.png'
import prismaImage from '../images/tech_prisma.png'
import reactImage from '../images/tech_react_js.png'
import tailwindImage from '../images/tech_tailwind_css.png'
import typescriptImage from '../images/tech_typescript.png'
import heroPortrait from '../images/projects_images/hero-portrait.png'

const images = {
  'about-profile': aboutProfile,
  'hero-portrait': heroPortrait,
  'bookstore-project-banner': bookstoreBanner,
  'devsphere-project-banner': devsphereBanner,
  'bilawal-project-banner': bilawalBanner,
  'tech-express-js': expressImage,
  'tech-mongodb': mongodbImage,
  'tech-nestjs': nestjsImage,
  'tech-next-js': nextImage,
  'tech-node-js': nodeImage,
  'tech-postgresql': postgresqlImage,
  'tech-prisma': prismaImage,
  'tech-react-js': reactImage,
  'tech-tailwind-css': tailwindImage,
  'tech-typescript': typescriptImage,
}

export function resolvePortfolioImage(image) {
  if (!image) return ''
  if (/^(https?:)?\/\//.test(image) || image.startsWith('/')) return image
  return images[image] || ''
}
