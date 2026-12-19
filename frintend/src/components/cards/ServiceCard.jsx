function ServiceCard({ service }) {
  return (
    <article className="min-h-36 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#111b3d]/95 to-[#0a1027]/95 p-5 text-center shadow-[0_0_22px_rgba(37,99,235,0.07)] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_0_28px_rgba(34,211,238,0.12)]">
      <span className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-500/90 to-cyan-500/80 text-xl font-bold text-white shadow-[0_0_18px_rgba(14,165,233,0.35)]" aria-hidden="true">
        {service.icon}
      </span>
      <h2 className="mt-3 text-sm font-bold text-white">{service.title}</h2>
      <p className="mt-1 text-xs leading-5 text-slate-300">{service.description}</p>
    </article>
  )
}

export default ServiceCard
