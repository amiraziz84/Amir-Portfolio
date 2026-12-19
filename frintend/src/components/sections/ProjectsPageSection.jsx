import { useState } from 'react'
import { usePortfolio } from '../../hooks/usePortfolio'
import ProjectShowcaseCard from '../cards/ProjectShowcaseCard'

const filters = ['All Projects', 'Full-Stack', 'E-commerce']

function ProjectsPageSection() {
  const { profile, projects } = usePortfolio()
  const [activeFilter, setActiveFilter] = useState('All Projects')
  const visibleProjects = activeFilter === 'All Projects'
    ? projects
    : projects.filter((project) => project.type === activeFilter)

  return (
    <section id="projects" className="scroll-mt-24 py-10 sm:py-14">
      <div className="text-center">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-fuchsia-400">My Projects</span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Projects I&apos;ve <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Built</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-300">
          {profile.projectsDescription}
        </p>
      </div>

      <div className="mt-7 flex flex-wrap justify-center gap-2" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
              activeFilter === filter
                ? 'border-violet-400/70 bg-gradient-to-r from-violet-600/80 to-blue-600/80 text-white shadow-[0_0_18px_rgba(124,58,237,0.22)]'
                : 'border-white/10 bg-[#0a1022]/80 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <ProjectShowcaseCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}

export default ProjectsPageSection
