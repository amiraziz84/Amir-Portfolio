import Home from './pages/home'
import AboutPage from './pages/about'
import SkillsPage from './pages/skills'
import ProjectsPage from './pages/projects'
import ExperiencePage from './pages/experience'
import ServicesPage from './pages/services'
import ContactPage from './pages/contact'
import NotFoundPage from './pages/not-found'

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/about') return <AboutPage />
  if (path === '/skills') return <SkillsPage />
  if (path === '/projects') return <ProjectsPage />
  if (path === '/experience') return <ExperiencePage />
  if (path === '/services') return <ServicesPage />
  if (path === '/contact') return <ContactPage />

  if (path === '/') return <Home />

  return <NotFoundPage />
}

export default App
