import { resolvePortfolioImage } from '../../assets/data/media'

function ProjectCard({ project }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-700/80 bg-[#080d1b] p-1.5 transition hover:-translate-y-1 hover:border-cyan-400/60">
      <img
        src={resolvePortfolioImage(project.image)}
        alt={project.imageAlt}
        className="aspect-[1.45/1] w-full rounded-xl object-cover"
        loading="lazy"
      />
      <div className="min-w-0 px-2 pb-2 pt-2">
        <h3 className="truncate text-xs font-bold">{project.name}</h3>
        <p className="mt-1 truncate text-[10px] text-slate-400">{project.category}</p>
      </div>
    </article>
  )
}

export default ProjectCard
