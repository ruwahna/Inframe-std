import { useState, useEffect } from 'react'
import { Aperture, Menu, X, CalendarCheck } from 'lucide-react'
import { STUDIO_INFO } from '../data/inframeData'

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Paket & Harga', href: '#paket' },
  { label: 'Booking', href: '#booking' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = () => {
    setIsOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-navy-950/90 shadow-lg shadow-black/30 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-navy-950/90 via-navy-950/55 to-transparent'
      }`}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <a
          href="#beranda"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-400 transition-transform duration-300 group-hover:scale-105 group-hover:border-amber-400/60">
            <Aperture className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-wide text-white sm:text-2xl">
              {STUDIO_INFO.brandName}
            </span>
            <span className="text-[10px] font-medium tracking-[0.22em] text-amber-400/90 uppercase">
              Kebumen Studio
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-amber-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#booking"
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-amber-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Booking Jadwal</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 p-2 text-slate-200 transition hover:border-amber-400/50 hover:text-amber-400 md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="border-t border-white/10 bg-navy-950/95 px-4 pb-6 pt-4 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-slate-200 transition hover:bg-white/5 hover:text-amber-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-white/10 pt-4">
            <a
              href="#booking"
              onClick={handleLinkClick}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Booking Jadwal</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
