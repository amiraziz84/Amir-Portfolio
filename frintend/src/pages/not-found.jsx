import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import NotFoundSection from '../components/sections/NotFoundSection'
import backgroundImage from '../assets/images/projects_images/bg_image.png'

function NotFoundPage() {
  return (
    <main
      className="min-h-screen overflow-hidden bg-[#030611] bg-cover bg-center bg-fixed text-white selection:bg-fuchsia-500/40"
      style={{
        backgroundImage: `linear-gradient(rgba(3, 6, 17, 0.3), rgba(3, 6, 17, 0.42)), url(${backgroundImage})`,
      }}
    >
      <Navbar />
      <NotFoundSection />
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        <Footer />
      </div>
    </main>
  )
}

export default NotFoundPage
