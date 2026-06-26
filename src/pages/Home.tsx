import { useRef } from 'react'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import ExperienceSection from '@/components/sections/ExperienceSection'
import HeroSection from '@/components/sections/HeroSection'
import JourneySection from '@/components/sections/JourneySection'
import PartnersSection from '@/components/sections/PartnersSection'
import { useRevealAnimation } from '@/hooks/useRevealAnimation'

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null)

  useRevealAnimation(pageRef)

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen overflow-hidden bg-[var(--color-bg)] text-[var(--color-text)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,220,90,0.13),transparent_30%),radial-gradient(circle_at_80%_24%,rgba(255,233,163,0.1),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(255,220,90,0.08),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.02),rgba(0,0,0,0.18))]" />
      <div className="noise-layer" />

      <div className="relative z-10">
        <SiteHeader />
        <main>
          <HeroSection />
          <ExperienceSection />
          <PartnersSection />
          <JourneySection />
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
