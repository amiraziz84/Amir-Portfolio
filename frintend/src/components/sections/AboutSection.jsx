import { usePortfolio } from '../../hooks/usePortfolio'
import { resolvePortfolioImage } from '../../assets/data/media'
import AboutStatCard from '../cards/AboutStatCard'
import AboutWhatIDoCard from '../cards/AboutWhatIDoCard'
import JourneyItem from '../cards/JourneyItem'

function AboutSection() {
  const { profile } = usePortfolio()

  return (
    <section id="about" className="scroll-mt-24 py-10 sm:py-14">
      <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <span className="text-xs font-bold text-fuchsia-400">About Me</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Who Am I<span className="text-cyan-300">?</span></h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            {profile.aboutDescription}
          </p>
          <a href={profile.resumeUrl} download className="mt-5 inline-flex rounded-full border border-fuchsia-500 px-4 py-2 text-xs font-semibold text-fuchsia-300 transition hover:bg-fuchsia-500/10">
            ↓ &nbsp;Download CV
          </a>
        </div>
        <div className="relative mx-auto flex h-64 w-full max-w-sm items-end justify-center overflow-hidden rounded-[26px] bg-gradient-to-br from-fuchsia-500 via-violet-600 to-cyan-500 p-1 shadow-[0_0_35px_rgba(73,72,255,0.25)] sm:h-72">
          <div className="relative flex h-full w-full items-end justify-center overflow-hidden rounded-[22px] bg-[#080d1b]">
            <img src={resolvePortfolioImage(profile.profileImage)} alt={`${profile.firstName} ${profile.lastName}`} className="h-full max-w-full object-contain object-bottom" />
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-3 sm:mt-10 sm:gap-5">
        {profile.stats.map((stat) => <AboutStatCard key={stat.label} {...stat} />)}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="text-xl font-extrabold sm:text-2xl">My Journey</h2>
          <ol className="relative mt-5 space-y-5 before:absolute before:bottom-1 before:left-[5px] before:top-1 before:w-px before:bg-gradient-to-b before:from-fuchsia-500 before:via-violet-500 before:to-cyan-400">
            {profile.journey.map((item) => <JourneyItem key={`${item.period}-${item.title}`} {...item} />)}
          </ol>
        </div>
        <AboutWhatIDoCard items={profile.whatIDo} />
      </div>
    </section>
  )
}

export default AboutSection