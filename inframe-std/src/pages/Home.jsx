import { useState, useCallback } from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import PortfolioGallery from '../components/PortfolioGallery'
import PricingSection from '../components/PricingSection'
import BookingSection from '../components/BookingSection'
import Footer from '../components/Footer'
import { PRICING_PACKAGES } from '../data/inframeData'
import { formatPackageOptionLabel } from '../lib/whatsapp'

const PORTFOLIO_TO_PRICING_MAP = {
  'Wedding & Prewedding': 'Wedding',
  Wisuda: 'Wisuda',
  Yearbook: 'Yearbook',
  'Ulang Tahun / Party': 'Ulang Tahun',
  'Drone / Aerial': 'Layanan Drone',
}

export default function Home() {
  const [selectedPackage, setSelectedPackage] = useState('')

  const scrollToBooking = useCallback(() => {
    const bookingEl = document.getElementById('booking')
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleSelectPackage = useCallback(
    (category, pkg) => {
      const formatted = formatPackageOptionLabel(category, pkg)
      setSelectedPackage(formatted)
      scrollToBooking()
    },
    [scrollToBooking],
  )

  const handleQuickBookFromPortfolio = useCallback(
    (portfolioCategory) => {
      const pricingCategory = PORTFOLIO_TO_PRICING_MAP[portfolioCategory]
      const categoryPackages = PRICING_PACKAGES[pricingCategory]

      if (pricingCategory && categoryPackages?.length) {
        const defaultPkg =
          categoryPackages.find((item) => item.popular) || categoryPackages[0]
        setSelectedPackage(formatPackageOptionLabel(pricingCategory, defaultPkg))
      }
      scrollToBooking()
    },
    [scrollToBooking],
  )

  return (
    <div className="flex min-h-screen flex-col bg-navy-950 text-slate-100">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PortfolioGallery onQuickBook={handleQuickBookFromPortfolio} />
        <PricingSection onSelectPackage={handleSelectPackage} />
        <BookingSection
          selectedPackage={selectedPackage}
          onPackageChange={setSelectedPackage}
        />
      </main>
      <Footer />
    </div>
  )
}
