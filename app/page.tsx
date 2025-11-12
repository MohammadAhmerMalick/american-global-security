import HeroSection from '@/components/sections/HeroSection'
import ClientsSliderSection from '@/components/sections/ClientsSliderSection'
import TopRankedAboutSection from '@/components/sections/TopRankedAboutSection'
import SecurityGuardTeamUnmatched from '@/components/sections/SecurityGuardTeamUnmatched'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ClientsSliderSection />
      <TopRankedAboutSection />
      <SecurityGuardTeamUnmatched />
    </main>
  )
}
