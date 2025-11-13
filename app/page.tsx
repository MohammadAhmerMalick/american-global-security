import HeroSection from '@/components/sections/HeroSection'
import ClientsSliderSection from '@/components/sections/ClientsSliderSection'
import TopRankedAboutSection from '@/components/sections/TopRankedAboutSection'
import SecurityGuardTeamUnmatched from '@/components/sections/SecurityGuardTeamUnmatched'
import SecurityGuardServicesSection from '@/components/sections/SecurityGuardServicesSection'

export default function Home() {
  return (
    <div className="space-y-12">
      <HeroSection />
      <ClientsSliderSection />
      <TopRankedAboutSection />
      <SecurityGuardServicesSection />
      <SecurityGuardTeamUnmatched />
    </div>
  )
}
