import { ArrowDownRight, Camera, Film, Compass, MapPin, Sparkles } from 'lucide-react'
import { STUDIO_INFO } from '../data/inframeData'

const HIGHLIGHTS = [
  {
    icon: Camera,
    title: 'Fotografi Sinematik',
    desc: 'Wedding, Wisuda, Yearbook & Event',
  },
  {
    icon: Film,
    title: 'Videografi 4K',
    desc: 'Highlight & Reels berkarakter film',
  },
  {
    icon: Compass,
    title: 'Aerial Drone',
    desc: 'Sudut pandang udara stabil & tajam',
  },
  {
    icon: MapPin,
    title: 'Berbasis di Kebumen',
    desc: 'Siap liputan Kebumen & sekitarnya',
  },
]

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy-950 pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Background Cinematic Photography */}
      <div className="absolute inset-0">
        <img
          src={STUDIO_INFO.heroImage}
          alt="Dokumentasi sinematik Inframe.std Kebumen"
          onError={(e) => {
            e.currentTarget.src = STUDIO_INFO.fallbackImage
          }}
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-navy-950/75 to-navy-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-transparent" />
        {/* Warm Amber Ambient Glow */}
        <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-amber-500/15 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Top Tag */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-medium tracking-wider text-amber-300 uppercase backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Studio Kreatif • Kebumen, Jawa Tengah</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Abadikan Setiap Momen Spesial dalam{' '}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200 bg-clip-text text-transparent italic">
              Bingkai Sinematik
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Inframe.std menghadirkan layanan fotografi profesional, videografi
            bercerita, dan aerial drone 4K di Kebumen dan sekitarnya — mulai
            dari Wedding, Prewedding, Wisuda, Yearbook, hingga liputan pesta
            dan lanskap udara.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#portofolio"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300"
            >
              <span>Lihat Portofolio</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-amber-400/60 hover:bg-amber-400/10 hover:text-amber-300"
            >
              <span>Booking Sekarang</span>
            </a>
          </div>
        </div>

        {/* Bottom Feature Cards */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-navy-900/65 p-5 backdrop-blur-md transition-all duration-300 hover:border-amber-400/40 hover:bg-navy-900/90"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400 transition-colors group-hover:bg-amber-400 group-hover:text-slate-950">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-sm font-semibold text-white">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
