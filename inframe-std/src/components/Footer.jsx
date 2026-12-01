import { Aperture, MapPin, Phone } from 'lucide-react'
import { STUDIO_INFO } from '../data/inframeData'

const CURRENT_YEAR = new Date().getFullYear()

function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#beranda" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-400">
                <Aperture className="h-5 w-5" />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-bold text-white">
                  {STUDIO_INFO.brandName}
                </span>
                <span className="text-[10px] font-medium tracking-[0.22em] text-amber-400/90 uppercase">
                  {STUDIO_INFO.tagline}
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Inframe.std adalah partner dokumentasi visual berbasis di Kebumen
              yang mengutamakan komposisi sinematik, ketulusan momen, dan
              kualitas produksi terbaik untuk setiap cerita hidup Anda.
            </p>
          </div>

          {/* Main Services */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
              Layanan Utama
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {STUDIO_INFO.servicesList.map((service) => (
                <li key={service}>
                  <a
                    href="#paket"
                    className="transition-colors hover:text-amber-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Social */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
              Lokasi &amp; Kontak
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>Kebumen - Jawa Tengah</span>
              </p>
              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-amber-300"
              >
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <span>{STUDIO_INFO.whatsappDisplay}</span>
              </a>
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-amber-400/60 hover:text-amber-300"
              >
                <InstagramIcon className="h-4 w-4 text-amber-400" />
                <span>Instagram {STUDIO_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {CURRENT_YEAR} {STUDIO_INFO.brandName}. Seluruh hak cipta
            dilindungi.
          </p>
          <p>Fotografi • Videografi • Aerial Drone — Kebumen, Jawa Tengah</p>
        </div>
      </div>
    </footer>
  )
}
