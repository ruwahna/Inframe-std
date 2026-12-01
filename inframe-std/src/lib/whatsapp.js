import { STUDIO_INFO } from '../data/inframeData'

/**
 * Format angka menjadi mata uang Rupiah Indonesia.
 * @param {number} amount
 * @returns {string}
 */
export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Format tanggal YYYY-MM-DD menjadi format Indonesia yang mudah dibaca.
 * @param {string} dateString
 * @returns {string}
 */
export function formatTanggalIndonesia(dateString) {
  if (!dateString) return '-'
  const parsed = new Date(`${dateString}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return dateString

  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed)
}

/**
 * Format label pilihan paket agar konsisten antara dropdown booking dan kartu paket.
 * @param {string} category
 * @param {{ name: string, price: number }} pkg
 * @returns {string}
 */
export function formatPackageOptionLabel(category, pkg) {
  return `${category} — ${pkg.name} (${formatRupiah(pkg.price)})`
}

/**
 * Membuat URL WhatsApp resmi dengan template pesan booking yang rapi.
 * @param {Object} formData
 * @returns {string}
 */
export function buildWhatsAppBookingUrl(formData) {
  const {
    nama = '',
    whatsapp = '',
    paket = '',
    tanggal = '',
    lokasi = '',
    catatan = '',
  } = formData

  const lines = [
    'Halo Admin *Inframe.std*, saya ingin melakukan booking jadwal pemotretan/videografi.',
    '',
    '*Detail Booking:*',
    `• Nama Pemesan: ${nama.trim()}`,
    `• No. WhatsApp: ${whatsapp.trim()}`,
    `• Kategori & Paket: ${paket || 'Konsultasi Paket'}`,
    `• Tanggal Acara: ${formatTanggalIndonesia(tanggal)}`,
    `• Lokasi Pemotretan: ${lokasi.trim()}`,
    `• Catatan Tambahan: ${catatan.trim() ? catatan.trim() : '-'}`,
    '',
    'Mohon info ketersediaan jadwalnya ya. Terima kasih!',
  ]

  const encodedMessage = encodeURIComponent(lines.join('\n'))
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodedMessage}`
}
