import { usePortfolio } from '../../hooks/usePortfolio'
import ProjectCard from '../cards/ProjectCard'

function ProjectsSection() {
  const { projects } = usePortfolio()

  return (
    <section id="projects" className="relative scroll-mt-24">
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 bottom-0 h-40 w-40 rounded-full bg-violet-700/10 blur-3xl" />
      <div className="relative grid gap-4 lg:grid-cols-[0.8fr_2.2fr] lg:items-center">
        <div className="py-2">
          <span className="text-xs font-bold text-sky-400">✦ &nbsp;My Projects</span>
          <h2 className="mt-1 text-2xl font-extrabold leading-tight sm:text-3xl">
            Some of My<br />
            <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-500 bg-clip-text text-transparent">Recent Work</span>
          </h2>
          <p className="mt-2 max-w-[260px] text-xs leading-4 text-slate-300">Here are a few projects I&apos;ve built with passion and clean code.</p>
          <a href="/projects" className="mt-3 inline-flex w-fit rounded-full border border-fuchsia-500 px-4 py-1.5 text-xs font-semibold text-violet-300 hover:bg-violet-500/10">View All Projects →</a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection