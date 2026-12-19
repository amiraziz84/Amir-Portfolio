import { useState } from 'react'
import { navigation } from '../assets/data/navigation'
import { usePortfolio } from '../hooks/usePortfolio'


function Navbar() {
  const { profile } = usePortfolio()
  const [activeLink, setActiveLink] = useState(() => {
    const currentHref = `${window.location.pathname}${window.location.hash}`
    const currentLink = navigation.find(({ href }) => href === currentHref)

    return currentLink?.label || (window.location.pathname.replace(/\/+$/, '') === '/about' ? 'About' : 'Home')
  })
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 mx-auto flex max-w-[1480px] items-center justify-between gap-5 border-b border-white/5 bg-[#030611]/85 px-6 py-4 backdrop-blur-xl lg:px-9">
      <a href="/" className="flex shrink-0 items-center gap-3 font-semibold tracking-tight">
        <span className="bg-gradient-to-br from-blue-400 via-violet-500 to-fuchsia-500 bg-clip-text text-4xl font-black leading-none text-transparent">MΛ</span>
        <span className="hidden text-sm sm:block">{profile.firstName} <span className="text-violet-300">{profile.lastName}</span></span>
      </a>

      <button
        type="button"
        className="rounded-lg border border-white/10 px-3 py-2 text-sm md:hidden"
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <nav className={`${menuOpen ? 'absolute left-4 right-4 top-full flex flex-col rounded-2xl border border-blue-400/20 bg-[#090e22] p-3 shadow-2xl md:static md:flex-row md:items-center md:rounded-full md:bg-[#080d20]/90 md:p-1' : 'hidden'} md:flex md:items-center md:rounded-full md:border md:border-blue-400/15 md:bg-[#080d20]/90 md:p-1`}>
        {navigation.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            onClick={() => {
              setActiveLink(label)
              setMenuOpen(false)
            }}
            className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium transition hover:bg-blue-500/15 hover:text-cyan-200 ${activeLink === label ? 'bg-gradient-to-r from-blue-600/60 to-violet-600/60 text-white' : 'text-slate-300'}`}
          >
            <span aria-hidden="true" className="text-sm">{icon}</span>
            {label}
          </a>
        ))}
      </nav>

      <span aria-label="Dark theme" className="hidden h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-lg text-slate-200 sm:grid">☾</span>
    </header>
  )
}

export default Navbar