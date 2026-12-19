function AboutStatCard({ value, label }) {
  return (
    <article className="rounded-2xl border border-blue-400/20 bg-[#0b1230]/90 px-3 py-4 text-center shadow-[0_0_20px_rgba(37,99,235,0.08)] sm:px-5 sm:py-5">
      <strong className="block text-2xl font-extrabold text-cyan-300 sm:text-3xl">{value}</strong>
      <p className="mt-1 text-[10px] text-slate-300 sm:text-xs">{label}</p>
    </article>
  )
}

export default AboutStatCard
