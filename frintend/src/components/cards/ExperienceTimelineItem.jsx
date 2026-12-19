function ExperienceTimelineItem({ experience }) {
  const { period, role, organization, description, mark, markStyle } = experience

  return (
    <li className="relative grid gap-4 pl-8 sm:grid-cols-[1fr_144px] sm:items-center sm:gap-8">
      <span aria-hidden="true" className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-[3px] border-[#080d1b] bg-fuchsia-400 shadow-[0_0_14px_rgba(217,70,239,0.9)]" />
      <div>
        <p className="text-xs font-semibold text-cyan-200 sm:text-sm">{period}</p>
        <h2 className="mt-1 text-lg font-bold text-white sm:text-xl">{organization}</h2>
        <h3 className="mt-0.5 text-sm font-semibold text-slate-200">{role}</h3>
        {description && <p className="mt-2 max-w-xl text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6">{description}</p>}
      </div>
      <div className="grid min-h-20 place-items-center rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#101d46]/95 to-[#081126]/95 px-4 py-3 text-center shadow-[0_0_24px_rgba(37,99,235,0.12)] sm:min-h-24">
        <span className={`text-xl font-extrabold tracking-wide ${markStyle}`}>{mark}</span>
        <span className="mt-1 text-[10px] font-semibold leading-4 text-slate-200 sm:text-xs">{organization}</span>
      </div>
    </li>
  )
}

export default ExperienceTimelineItem
