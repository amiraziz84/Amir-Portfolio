
import { usePortfolio } from '../../hooks/usePortfolio'
import heroBanner from '../../assets/images/hero-banner.png'

function Hero() {
  const { profile } = usePortfolio()

  return (
    <section id="home" className="relative isolate scroll-mt-20 border-b border-blue-500/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_45%,rgba(17,72,221,0.22),transparent_43%),radial-gradient(ellipse_at_6%_100%,rgba(96,0,255,0.18),transparent_34%)]"
      />

      <div className="relative mx-auto grid min-h-[500px] max-w-[1480px] items-stretch gap-6 px-2 pb-8 pt-5 sm:px-4 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 lg:pb-6 lg:pt-0">

        {/* div 1 */}
        <div className="relative z-20 flex h-full max-w-[530px] flex-col justify-center py-8 lg:py-0">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-800/80 px-4 py-1.5 text-xs font-semibold text-slate-100">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            {profile.role}
          </div>

          <h1 className="text-5xl font-extrabold leading-[0.88] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            {profile.firstName}
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent">
              {profile.lastName}
            </span>
          </h1>

          <p className="mt-5 max-w-[390px] text-sm leading-5 text-slate-300 sm:text-base sm:leading-6">
            I&apos;m a <span className="font-semibold text-cyan-300">{profile.role}</span> {profile.heroDescription}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2 text-sm font-bold shadow-lg shadow-blue-500/20 transition hover:scale-105"
            >
              Hire Me <span aria-hidden="true">→</span>
            </a>

            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-violet-400 px-5 py-2 text-sm font-semibold transition hover:bg-violet-500/15"
            >
              <span aria-hidden="true">↓</span> Download CV
            </a>
          </div>

          <div className="mt-4 flex gap-3">
            {profile.socialLinks.map(({ label, icon, href }) => {
              const isExternal = href.startsWith('https://')

              return (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className="grid h-9 w-9 place-items-center rounded-full border border-slate-600/70 bg-slate-800/70 text-sm font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
                >
                  {icon}
                </a>
              )
            })}
          </div>
        </div>

        {/* div 2 */}
        <div className="relative mx-auto flex h-full  min-h-0 w-full max-w-600 self-stretch items-stretch justify-center">
          <div className="relative h-full min-h-0 w-full">
            <img
              src={heroBanner}
              alt={`Portfolio hero image featuring ${profile.firstName} ${profile.lastName} and development technologies`}
              className="block h-full min-h-0 w-full object-fill pt-10 pb-10"
              fetchPriority="high"
            />

            <a
              href="#skills"
              aria-label="Scroll to skills"
              title="Scroll to skills"
              className="absolute bottom-[2%] left-[8%] h-[19%] w-[18%] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
            />
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
