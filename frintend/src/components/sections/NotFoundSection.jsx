function NotFoundSection() {
  return (
    <section className="relative grid min-h-[calc(100svh-148px)] place-items-center overflow-hidden px-5 py-12 text-center">
      <span aria-hidden="true" className="absolute left-[16%] top-[25%] text-4xl drop-shadow-[0_0_16px_rgba(59,130,246,0.7)] sm:text-5xl">🪐</span>
      <span aria-hidden="true" className="absolute right-[17%] top-[23%] text-3xl text-cyan-200 drop-shadow-[0_0_16px_rgba(34,211,238,0.9)]">✦</span>

      <div className="relative">
        <div aria-hidden="true" className="absolute -top-14 left-1/2 z-10 -translate-x-1/2 text-6xl drop-shadow-[0_0_18px_rgba(96,165,250,0.75)] sm:-top-20 sm:text-8xl">
          🧑‍🚀
        </div>
        <h1 className="bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 bg-clip-text pt-8 text-[7rem] font-black leading-none tracking-[-0.08em] text-transparent drop-shadow-[0_0_35px_rgba(99,102,241,0.28)] sm:pt-10 sm:text-[11rem]">
          404
        </h1>
        <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">Page Not Found</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-300">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <a
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-xs font-bold text-white shadow-[0_0_24px_rgba(124,58,237,0.35)] transition hover:scale-105"
        >
          Go Home <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  )
}

export default NotFoundSection
