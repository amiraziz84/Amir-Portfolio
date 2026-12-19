import Navbar from '../components/Navbar'
import Hero from '../components/sections/Hero'
import SkillsSection from '../components/sections/SkillsSection'
import ProjectsSection from '../components/sections/ProjectsSection'
import Footer from '../components/Footer'
import backgroundImage from '../assets/images/projects_images/bg_image.png'


function HomePage() {
  return (
    <main
      className="min-h-screen overflow-hidden bg-[#030611] bg-cover bg-center bg-fixed text-white selection:bg-fuchsia-500/40"
      style={{
        backgroundImage: `linear-gradient(rgba(3, 6, 17, 0.4), rgba(3, 6, 17, 0.58)), url(${backgroundImage})`,
      }}
    >
      <Navbar />
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        <Hero />
        <div className="space-y-10 py-8 sm:space-y-12 sm:py-10">
          <SkillsSection />
          <ProjectsSection />
        </div>
        <Footer />
      </div>
    </main>
  )
}

export default HomePage