import { useState } from 'react'
import { Check, Clock, Image as ImageIcon, Sparkles, Tag } from 'lucide-react'
import { PRICING_CATEGORIES, PRICING_PACKAGES } from '../data/inframeData'
import { formatRupiah } from '../lib/whatsapp'

export default function PricingSection({ onSelectPackage }) {
  const [activeTab, setActiveTab] = useState(PRICING_CATEGORIES[0])

  const packages = PRICING_PACKAGES[activeTab] || []

  return (
    <section
      id="paket"
      className="relative overflow-hidden bg-navy-950 py-20 text-slate-100 sm:py-24"
    >
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
            <Tag className="h-4 w-4" />
            <span>Katalog Paket &amp; Pricelist</span>
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Investasi Visual untuk Momen Terbaik Anda
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Pilih kategori layanan di bawah untuk melihat estimasi harga,
            durasi liputan, dan output yang Anda dapatkan. Klik{' '}
            <span className="font-medium text-amber-300">Pilih Paket Ini</span>{' '}
            untuk langsung mengisi formulir booking.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Kategori paket dan harga"
          className="mt-10 flex flex-wrap justify-center gap-2.5"
        >
          {PRICING_CATEGORIES.map((category) => {
            const isActive = activeTab === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(category)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isActive
                    ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20'
                    : 'border border-white/15 bg-navy-900/70 text-slate-300 hover:border-amber-400/50 hover:text-white'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {packages.map((pkg) => {
            const isPopular = pkg.popular
            return (
              <article
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-7 transition-all duration-300 sm:p-8 ${
                  isPopular
                    ? 'border-amber-400/60 bg-gradient-to-b from-navy-800/95 to-navy-900 shadow-2xl shadow-amber-500/10 lg:-translate-y-2'
                    : 'border-white/10 bg-navy-900/60 hover:border-white/25'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 right-6 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1 text-[11px] font-bold tracking-wider text-slate-950 uppercase shadow-md">
                    <Sparkles className="h-3 w-3" />
                    <span>Paling Diminati</span>
                  </div>
                )}

                <div>
                  {/* Tier & Name */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-wider text-amber-300 uppercase">
                      {pkg.tier}
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {activeTab}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 min-h-[2.75rem] text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {pkg.description}
                  </p>

                  {/* Price */}
                  <div className="mt-6 border-y border-white/10 py-5">
                    <span className="text-xs text-slate-400">
                      Estimasi Mulai Dari
                    </span>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="font-display text-4xl font-bold tracking-tight text-white">
                        {formatRupiah(pkg.price)}
                      </span>
                    </div>

                    {/* Key Specs Badges */}
                    <div className="mt-4 flex flex-col gap-2 text-xs text-slate-300">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 shrink-0 text-amber-400" />
                        <span>{pkg.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ImageIcon className="h-4 w-4 shrink-0 text-amber-400" />
                        <span>{pkg.deliverables}</span>
                      </div>
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-400">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(activeTab, pkg)}
                    className={`w-full cursor-pointer rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 ${
                      isPopular
                        ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20 hover:bg-amber-300'
                        : 'border border-white/20 bg-white/5 text-white hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950'
                    }`}
                  >
                    Pilih Paket Ini
                  </button>
                </div>
              </article>
            )
          })}
        </div>

        {/* Custom Note */}
        <p className="mt-10 text-center text-xs text-slate-400 sm:text-sm">
          Butuh penyesuaian durasi, konsep khusus, atau liputan di luar area
          Kebumen? Hubungi kami melalui form booking untuk penawaran custom.
        </p>
      </div>
    </section>
  )
}
