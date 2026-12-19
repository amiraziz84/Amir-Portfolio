function AboutWhatIDoCard({ items }) {
  return (
    <article className="rounded-2xl border border-blue-400/30 bg-gradient-to-br from-[#101d46]/95 to-[#081126]/95 p-5 shadow-[0_0_28px_rgba(37,99,235,0.12)] sm:p-6">
      <h3 className="text-lg font-bold text-cyan-200">What I Do?</h3>
      <ul className="mt-4 space-y-3">
        {items.map((service) => (
          <li key={service} className="flex items-center gap-3 text-xs text-slate-200 sm:text-sm">
            <span aria-hidden="true" className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-violet-600 text-[10px] font-bold text-white shadow-[0_0_12px_rgba(139,92,246,0.5)]">✓</span>
            {service}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default AboutWhatIDoCard
