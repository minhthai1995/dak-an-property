'use client'

import { useState } from 'react'
import Navigation from '@/components/navigation'
import HeroSection from '@/components/hero-section'
import PropertyDetails from '@/components/property-details'
import MapSection from '@/components/map-section'
import LandmarksSection from '@/components/landmarks-section'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'

export default function Home() {
  const [language, setLanguage] = useState<'en' | 'vi'>('en')

  return (
    <div className="min-h-screen">
      <Navigation language={language} onLanguageChange={setLanguage} />
      <HeroSection language={language} />
      <PropertyDetails language={language} />
      <MapSection language={language} />
      <LandmarksSection language={language} />
      <ContactSection language={language} />
      <Footer language={language} />
    </div>
  )
}
