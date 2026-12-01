import { useState } from 'react'
import {
  Calendar,
  MapPin,
  MessageCircle,
  Send,
  User,
  Phone,
  Package,
  FileText,
  CheckCircle2,
} from 'lucide-react'
import {
  PRICING_CATEGORIES,
  PRICING_PACKAGES,
  STUDIO_INFO,
} from '../data/inframeData'
import {
  buildWhatsAppBookingUrl,
  formatPackageOptionLabel,
} from '../lib/whatsapp'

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

export default function BookingSection({ selectedPackage, onPackageChange }) {
  const [formData, setFormData] = useState({
    nama: '',
    whatsapp: '',
    tanggal: '',
    lokasi: '',
    catatan: '',
  })
  const [errorMsg, setErrorMsg] = useState('')
  const [submittedUrl, setSubmittedUrl] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errorMsg) setErrorMsg('')
    if (submittedUrl) setSubmittedUrl('')
  }

  const handlePackageSelect = (e) => {
    if (onPackageChange) {
      onPackageChange(e.target.value)
    }
    if (errorMsg) setErrorMsg('')
    if (submittedUrl) setSubmittedUrl('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.nama.trim()) {
      setErrorMsg('Mohon isi nama pemesan terlebih dahulu.')
      return
    }
    if (!formData.whatsapp.trim()) {
      setErrorMsg('Mohon isi nomor WhatsApp aktif Anda.')
      return
    }
    if (!selectedPackage) {
      setErrorMsg('Mohon pilih kategori & paket layanan.')
      return
    }
    if (!formData.tanggal) {
      setErrorMsg('Mohon tentukan tanggal acara atau pemotretan.')
      return
    }
    if (!formData.lokasi.trim()) {
      setErrorMsg('Mohon isi lokasi pemotretan yang direncanakan.')
      return
    }

    const waUrl = buildWhatsAppBookingUrl({
      ...formData,
      paket: selectedPackage,
    })
    setSubmittedUrl(waUrl)
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id="booking"
      className="relative border-t border-white/10 bg-navy-900 py-20 text-slate-100 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Studio Booking Info */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
              <MessageCircle className="h-4 w-4" />
              <span>Reservasi Jadwal</span>
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Booking Sesi Anda Sekarang
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Lengkapi formulir di samping untuk cek ketersediaan tanggal.
              Setelah diklik, data Anda otomatis terformat rapi dan langsung
              terhubung ke WhatsApp Admin Inframe.std.
            </p>

            {/* Info Cards */}
            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-navy-950/60 p-5">
                <p className="text-xs font-semibold tracking-wider text-amber-400 uppercase">
                  Area Layanan Utama
                </p>
                <p className="mt-1.5 text-sm font-medium text-white">
                  {STUDIO_INFO.city}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {STUDIO_INFO.coverageAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-white/10 bg-navy-950/60 p-5 transition hover:border-amber-400/50"
                >
                  <div className="flex items-center gap-2.5 text-amber-400">
                    <Phone className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase">
                      WhatsApp Studio
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white group-hover:text-amber-300">
                    {STUDIO_INFO.whatsappDisplay}
                  </p>
                </a>

                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-white/10 bg-navy-950/60 p-5 transition hover:border-amber-400/50"
                >
                  <div className="flex items-center gap-2.5 text-amber-400">
                    <InstagramIcon className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase">
                      Instagram
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white group-hover:text-amber-300">
                    {STUDIO_INFO.instagramHandle}
                  </p>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/10 bg-navy-950/90 p-6 shadow-2xl sm:p-8 lg:p-10"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Formulir Booking Jadwal
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Isi data lengkap untuk percepat proses konfirmasi jadwal
                  </p>
                </div>
                {selectedPackage && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Paket Terpilih
                  </span>
                )}
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mb-6 rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Nama Pemesan */}
                <div>
                  <label
                    htmlFor="booking-nama"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    <User className="h-3.5 w-3.5 text-amber-400" />
                    <span>Nama Pemesan</span>
                  </label>
                  <input
                    id="booking-nama"
                    name="nama"
                    type="text"
                    required
                    value={formData.nama}
                    onChange={handleChange}
                    placeholder="Contoh: Raka Pratama"
                    className="w-full rounded-xl border border-white/15 bg-navy-900 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none"
                  />
                </div>

                {/* Nomor WhatsApp */}
                <div>
                  <label
                    htmlFor="booking-wa"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    <Phone className="h-3.5 w-3.5 text-amber-400" />
                    <span>Nomor WhatsApp</span>
                  </label>
                  <input
                    id="booking-wa"
                    name="whatsapp"
                    type="tel"
                    required
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="Contoh: 0852xxxxxxxx"
                    className="w-full rounded-xl border border-white/15 bg-navy-900 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none"
                  />
                </div>

                {/* Pilihan Kategori & Paket */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-paket"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    <Package className="h-3.5 w-3.5 text-amber-400" />
                    <span>Pilihan Kategori &amp; Paket</span>
                  </label>
                  <select
                    id="booking-paket"
                    name="paket"
                    required
                    value={selectedPackage}
                    onChange={handlePackageSelect}
                    className="w-full rounded-xl border border-white/15 bg-navy-900 px-4 py-3 text-sm text-white transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none"
                  >
                    <option value="">
                      -- Pilih Kategori &amp; Paket Layanan --
                    </option>
                    {PRICING_CATEGORIES.map((category) => (
                      <optgroup
                        key={category}
                        label={`Kategori: ${category}`}
                        className="bg-navy-950 text-amber-300"
                      >
                        {(PRICING_PACKAGES[category] || []).map((pkg) => {
                          const optionValue = formatPackageOptionLabel(
                            category,
                            pkg,
                          )
                          return (
                            <option
                              key={pkg.id}
                              value={optionValue}
                              className="bg-navy-900 text-white"
                            >
                              {optionValue}
                            </option>
                          )
                        })}
                      </optgroup>
                    ))}
                    <option
                      value="Konsultasi Paket Custom"
                      className="bg-navy-900 text-amber-300"
                    >
                      Konsultasi Paket Custom / Kebutuhan Khusus
                    </option>
                  </select>
                </div>

                {/* Tanggal Acara */}
                <div>
                  <label
                    htmlFor="booking-tanggal"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    <Calendar className="h-3.5 w-3.5 text-amber-400" />
                    <span>Tanggal Acara</span>
                  </label>
                  <input
                    id="booking-tanggal"
                    name="tanggal"
                    type="date"
                    required
                    value={formData.tanggal}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/15 bg-navy-900 px-4 py-3 text-sm text-white [color-scheme:dark] transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none"
                  />
                </div>

                {/* Lokasi Pemotretan */}
                <div>
                  <label
                    htmlFor="booking-lokasi"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    <MapPin className="h-3.5 w-3.5 text-amber-400" />
                    <span>Lokasi Pemotretan</span>
                  </label>
                  <input
                    id="booking-lokasi"
                    name="lokasi"
                    type="text"
                    required
                    value={formData.lokasi}
                    onChange={handleChange}
                    placeholder="Contoh: Pantai Menganti / Gombong"
                    className="w-full rounded-xl border border-white/15 bg-navy-900 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none"
                  />
                </div>

                {/* Catatan Tambahan */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-catatan"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    <FileText className="h-3.5 w-3.5 text-amber-400" />
                    <span>Catatan Tambahan</span>
                  </label>
                  <textarea
                    id="booking-catatan"
                    name="catatan"
                    rows={3}
                    value={formData.catatan}
                    onChange={handleChange}
                    placeholder="Tulis jam mulai acara, konsep warna/moodboard yang diinginkan, atau jumlah peserta..."
                    className="w-full resize-y rounded-xl border border-white/15 bg-navy-900 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-7">
                <button
                  type="submit"
                  className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-amber-400 px-6 py-4 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
                >
                  <Send className="h-4 w-4" />
                  <span>Kirim Booking via WhatsApp</span>
                </button>
              </div>

              {submittedUrl && (
                <div className="mt-5 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs text-emerald-200 sm:text-sm">
                  <p className="font-semibold text-emerald-300">
                    Pesan booking siap dikirim!
                  </p>
                  <p className="mt-1 text-emerald-200/90">
                    Jika jendela WhatsApp tidak terbuka otomatis,{' '}
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline hover:text-white"
                    >
                      klik tautan ini untuk membuka WhatsApp
                    </a>
                    .
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
