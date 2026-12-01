import { useState, useEffect, useCallback } from 'react'
import {
  Eye,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  CalendarCheck,
} from 'lucide-react'
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  STUDIO_INFO,
} from '../data/inframeData'

export default function PortfolioGallery({ onQuickBook }) {
  const [activeCategory, setActiveCategory] = useState('Semua')
  const [selectedIndex, setSelectedIndex] = useState(null)

  const filteredItems =
    activeCategory === 'Semua'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory)

  const selectedItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null

  const handleClose = useCallback(() => {
    setSelectedIndex(null)
  }, [])

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null
      return (prev - 1 + filteredItems.length) % filteredItems.length
    })
  }, [filteredItems.length])

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null
      return (prev + 1) % filteredItems.length
    })
  }, [filteredItems.length])

  useEffect(() => {
    if (selectedIndex === null) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') handleClose()
      if (event.key === 'ArrowLeft') handlePrev()
      if (event.key === 'ArrowRight') handleNext()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex, handleClose, handlePrev, handleNext])

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setSelectedIndex(null)
  }

  return (
    <section
      id="portofolio"
      className="relative bg-stone-50 py-20 text-slate-900 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-amber-600 uppercase">
              <Camera className="h-4 w-4" />
              <span>Karya &amp; Dokumentasi</span>
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Galeri Portofolio Terpilih
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Setiap bingkai kami rancang dengan komposisi sinematik, tata cahaya
              alami, dan sentuhan warna yang abadi. Klik foto untuk melihat
              detail proyek dalam tampilan penuh.
            </p>
          </div>
          <div className="text-xs font-medium text-slate-500">
            Menampilkan{' '}
            <span className="font-semibold text-slate-900">
              {filteredItems.length}
            </span>{' '}
            proyek terpilih
          </div>
        </div>

        {/* Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter kategori portofolio"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:px-5 sm:py-2.5 sm:text-sm ${
                  isActive
                    ? 'bg-slate-900 text-amber-300 shadow-md shadow-slate-900/15'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                <img
                  src={item.imageUrl}
                  alt={`${item.title} — ${item.category}`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = STUDIO_INFO.fallbackImage
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Hover Overlay (Desktop) */}
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex justify-end">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md">
                      <Eye className="h-4 w-4" />
                    </span>
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-amber-400 px-3 py-1 text-[11px] font-semibold text-slate-950">
                      {item.category}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-amber-400" />
                      <span>{item.location}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Editorial Caption Bar (Always readable on mobile & desktop) */}
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-amber-600 uppercase">
                    {item.category}
                  </p>
                  <h3 className="truncate text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                </div>
                <span className="shrink-0 rounded-full border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-500">
                  {item.year}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal Preview */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${selectedItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
          onClick={handleClose}
        >
          <div
            className="animate-modal-in relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-navy-900 text-white shadow-2xl lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Tutup preview"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-navy-950/80 text-white backdrop-blur-md transition hover:border-amber-400 hover:text-amber-400"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Image Preview Container */}
            <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-black sm:min-h-[380px] lg:min-h-[500px]">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                onError={(e) => {
                  e.currentTarget.src = STUDIO_INFO.fallbackImage
                }}
                className="max-h-[60vh] w-full object-contain lg:max-h-[85vh]"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-navy-950/75 text-white transition hover:border-amber-400 hover:text-amber-400"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-navy-950/75 text-white transition hover:border-amber-400 hover:text-amber-400"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Details Sidebar */}
            <div className="flex w-full flex-col justify-between border-t border-white/10 p-6 sm:p-8 lg:w-96 lg:border-t-0 lg:border-l">
              <div>
                <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                  {selectedItem.category}
                </span>
                <h3 className="mt-4 font-display text-3xl font-semibold leading-tight text-white">
                  {selectedItem.title}
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-amber-400" />
                    {selectedItem.location}
                  </span>
                  <span>Tahun {selectedItem.year}</span>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-slate-300">
                  {selectedItem.description}
                </p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    handleClose()
                    if (onQuickBook) {
                      onQuickBook(selectedItem.category)
                    }
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Booking Konsep Serupa</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
