'use client'

import HeroSection from '@/components/HeroSection'
import GreatShiftSection from '@/components/GreatShiftSection'
import UniverseSection from '@/components/UniverseSection'
import ImpactSection from '@/components/ImpactSection'
import ContactSection from '@/components/ContactSection'

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      <GreatShiftSection />
      <UniverseSection />
      <ImpactSection />
      <ContactSection />
    </main>
  )
}
