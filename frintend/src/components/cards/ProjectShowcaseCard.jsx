import { resolvePortfolioImage } from '../../assets/data/media'

function ProjectShowcaseCard({ project }) {
  const projectUrl = project.liveUrl || project.githubUrl

  return (
    <article className="group overflow-hidden rounded-2xl border border-blue-400/20 bg-[#080d1b]/95 shadow-[0_0_24px_rgba(37,99,235,0.07)] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]">
      <div className="relative overflow-hidden border-b border-white/10 bg-[#0b1329]">
        <img
          src={resolvePortfolioImage(project.image)}
          alt={project.imageAlt}
          className="aspect-[2.4/1] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-full border border-cyan-300/25 bg-[#050a18]/85 px-3 py-1 text-[10px] font-semibold text-cyan-200 backdrop-blur">
          {project.type}
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-fuchsia-300">{project.category}</p>
        <h2 className="mt-1 text-base font-bold text-white sm:text-lg">{project.name}</h2>
        <p className="mt-2 min-h-10 text-xs leading-5 text-slate-400">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
          {project.technologies.map((technology) => (
            <li key={technology} className="rounded-full border border-blue-400/15 bg-blue-500/10 px-2.5 py-1 text-[10px] text-slate-300">
              {technology}
            </li>
          ))}
        </ul>
        {projectUrl && (
          <a
            href={projectUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 transition hover:text-white"
          >
            {project.liveUrl ? 'View Live Project' : 'View GitHub Profile'} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  )
}

export default ProjectShowcaseCard
