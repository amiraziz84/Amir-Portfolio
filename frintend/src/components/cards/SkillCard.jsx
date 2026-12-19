import { resolvePortfolioImage } from '../../assets/data/media'

function SkillCard({ skill }) {
  return (
    <article className="grid min-h-[88px] place-items-center rounded-xl border border-blue-400/20 bg-[#0b1329]/90 px-2 py-3 text-center shadow-[0_0_18px_rgba(37,99,235,0.08)] transition hover:-translate-y-1 hover:border-cyan-400/50">
      {skill.image
        ? <img src={resolvePortfolioImage(skill.image)} alt="" className="h-9 w-9 object-contain" loading="lazy" />
        : <span className={`text-2xl font-bold ${skill.color}`} aria-hidden="true">{skill.icon}</span>}
      <p className="mt-1 whitespace-nowrap text-[10px] font-medium text-slate-200">{skill.name}</p>
    </article>
  )
}

export default SkillCard
