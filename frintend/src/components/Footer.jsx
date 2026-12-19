import { usePortfolio } from '../hooks/usePortfolio'

function Footer() {
  const { profile } = usePortfolio()

  return (
    <footer className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-5 text-xs text-slate-400 sm:flex-row">
      <a href="/" className="font-semibold text-slate-200">{profile.firstName} {profile.lastName}</a>
      <p>Designed and built with React, Vite &amp; Tailwind CSS.</p>
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-5">
        <a href="tel:03059601917" className="transition hover:text-cyan-300">03059601917</a>
        <a href="/" className="transition hover:text-cyan-300">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default Footer