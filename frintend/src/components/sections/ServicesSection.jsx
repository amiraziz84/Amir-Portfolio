import { usePortfolio } from '../../hooks/usePortfolio'
import ServiceCard from '../cards/ServiceCard'

function ServicesSection() {
  const { profile, services } = usePortfolio()

  return (
    <section id="services" className="scroll-mt-24 py-10 sm:py-14">
      <div className="mb-6">
        <span className="text-xs font-bold text-fuchsia-400">My Services</span>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">What I Offer</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
          {profile.servicesDescription}
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => <ServiceCard key={service.title} service={service} />)}
      </div>
      <div className="mt-5 flex flex-col items-center gap-4 rounded-2xl border border-blue-400/20 bg-gradient-to-r from-[#10183a]/95 via-[#15113d]/95 to-[#0b1737]/95 p-5 sm:flex-row sm:justify-between sm:px-7 sm:py-6">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="text-4xl drop-shadow-[0_0_12px_rgba(139,92,246,0.7)]">🚀</span>
          <div>
            <h2 className="font-bold text-white">Let&apos;s Build Something Great Together!</h2>
            <p className="mt-1 text-xs text-slate-300">Have a project in mind? Let&apos;s discuss it.</p>
          </div>
        </div>
        <a href="/contact" className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-xs font-bold shadow-[0_0_20px_rgba(124,58,237,0.3)] transition hover:brightness-110">
          Hire Me <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  )
}

export default ServicesSection