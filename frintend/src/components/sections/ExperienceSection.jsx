import ExperienceTimelineItem from '../cards/ExperienceTimelineItem'
import { usePortfolio } from '../../hooks/usePortfolio'

function ExperienceSection() {
  const { profile, experiences } = usePortfolio()

  return (
    <section id="experience" className="scroll-mt-24 py-10 sm:py-14">
      <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto] sm:gap-10">
        <div>
          <span className="text-xs font-bold text-fuchsia-400">My Experience</span>
          <h1 className="mt-2 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Professional<br className="hidden sm:block" /> Experience
          </h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
            {profile.experienceDescription}
          </p>
        </div>
        <div aria-hidden="true" className="hidden h-36 w-36 place-items-center rounded-3xl border border-blue-400/20 bg-blue-500/5 text-violet-400 shadow-[0_0_40px_rgba(59,130,246,0.12)] sm:grid">
          <svg viewBox="0 0 96 96" fill="none" className="h-24 w-24 drop-shadow-[0_0_12px_rgba(139,92,246,0.65)]">
            <path d="M33 28v-7a7 7 0 0 1 7-7h16a7 7 0 0 1 7 7v7M13 35a7 7 0 0 1 7-7h56a7 7 0 0 1 7 7v39a8 8 0 0 1-8 8H21a8 8 0 0 1-8-8V35Z" stroke="url(#briefcase-gradient)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13 48h30v8h14v-8h26" stroke="url(#briefcase-gradient)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <defs>
              <linearGradient id="briefcase-gradient" x1="13" y1="14" x2="83" y2="82" gradientUnits="userSpaceOnUse">
                <stop stopColor="#8B5CF6" />
                <stop offset="1" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <ol className="relative mt-8 space-y-6 before:absolute before:bottom-5 before:left-[7px] before:top-5 before:w-0.5 before:bg-gradient-to-b before:from-fuchsia-500 before:via-violet-500 before:to-cyan-400 sm:mt-10 sm:max-w-3xl sm:space-y-7">
        {experiences.map((experience) => (
          <ExperienceTimelineItem key={`${experience.period}-${experience.organization}`} experience={experience} />
        ))}
      </ol>
    </section>
  )
}

export default ExperienceSection