import workspaceImage from '../../assets/images/01_hero_profile_and_workspace.png'
import { usePortfolio } from '../../hooks/usePortfolio'

function LearningCard() {
  const { profile } = usePortfolio()

  return (
    <article className="grid overflow-hidden rounded-2xl border border-blue-400/25 bg-gradient-to-br from-[#0a1024]/95 to-[#070b19]/95 shadow-[0_0_30px_rgba(37,99,235,0.12)] md:grid-cols-2">
      <div className="relative min-h-52 overflow-hidden md:min-h-64">
        <img
          src={workspaceImage}
          alt="Developer workspace with a laptop"
          className="absolute bottom-0 left-0 h-[400%] w-[200%] max-w-none object-cover object-left-bottom"
          loading="lazy"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#080d1b]/50 md:to-[#080d1b]" />
      </div>
      <div className="flex flex-col justify-center p-5 sm:p-8">
        <h2 className="text-xl font-extrabold leading-tight text-cyan-300 sm:text-2xl">{profile.learningTitle}</h2>
        <p className="mt-3 max-w-md text-xs leading-5 text-slate-300 sm:text-sm sm:leading-6">
          {profile.learningDescription}
        </p>
        <a href="/contact" className="mt-5 inline-flex w-fit rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-bold shadow-lg shadow-violet-600/20">
          Let&apos;s Connect →
        </a>
      </div>
    </article>
  )
}

export default LearningCard
