function JourneyItem({ period, title, detail }) {
  return (
    <li className="relative pl-7">
      <span aria-hidden="true" className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-fuchsia-400 shadow-[0_0_12px_#a855f7]" />
      <p className="text-xs font-bold text-fuchsia-300">{period}</p>
      <h4 className="mt-1 text-sm font-bold text-white">{title}</h4>
      <p className="mt-0.5 text-xs text-slate-400">{detail}</p>
    </li>
  )
}

export default JourneyItem
