import HeroSection from '@/components/sections/HeroSection'
import FaqsSection from '@/frontend/components/sections/FaqsSection'
import BlogsSection from '@/frontend/components/sections/BlogsSection'
// import ClientsSliderSection from '@/components/sections/ClientsSliderSection'
import TopRankedAboutSection from '@/components/sections/TopRankedAboutSection'
import WhyChooseUsSection from '@/frontend/components/sections/WhyChooseUsSection'
import SecurityGuardTeamUnmatched from '@/components/sections/SecurityGuardTeamUnmatched'
import SecurityGuardServicesSection from '@/components/sections/SecurityGuardServicesSection'

export default function Home() {
  return (
    <div className="space-y-6 md:space-y-12">
      <HeroSection />
      {/* <ClientsSliderSection /> */}
      <TopRankedAboutSection />
      <SecurityGuardServicesSection />
      <SecurityGuardTeamUnmatched />
      <WhyChooseUsSection />
      <FaqsSection />
      <BlogsSection />
    </div>
  )
}
