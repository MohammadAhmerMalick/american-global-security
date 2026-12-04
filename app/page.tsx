import type { ResolvedMetadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import FaqsSection from '@/frontend/components/sections/FaqsSection'
import BlogsSection from '@/frontend/components/sections/BlogsSection'
// import ClientsSliderSection from '@/components/sections/ClientsSliderSection'
import TopRankedAboutSection from '@/components/sections/TopRankedAboutSection'
import WhyChooseUsSection from '@/frontend/components/sections/WhyChooseUsSection'
import SecurityGuardTeamUnmatched from '@/components/sections/SecurityGuardTeamUnmatched'
import SecurityGuardServicesSection from '@/components/sections/SecurityGuardServicesSection'

// // seo meta
// export async function generateMetadata() {
//   return {
//     title: '',
//     description: '',
//   }
// }
// const x = {
//   populate: {
//     Page_Meta: {
//       populate: '*',
//     },
//     Hero_Section: {
//       populate: '*',
//     },
//     Top_Ranked_About_Section: {
//       populate: '*',
//     },
//   },
// }

export default async function Home() {
  const res = await fetch(
    'http://localhost:1337/api/home-page?populate[Page_Meta][populate]=*&populate[Hero_Section][populate]=*&populate[Top_Ranked_About_Section][populate]=*'
  )
  const resJson = await (await res).json()
  const data = resJson.data
  console.log(data)

  return (
    <div className="space-y-6 md:space-y-12">
      <HeroSection
        cta={data.Hero_Section.cta}
        link={data.Hero_Section.link}
        heading={data.Hero_Section.heading}
        paragraph={data.Hero_Section.paragraph}
        subheading={data.Hero_Section.subheading}
      />
      {/* <ClientsSliderSection /> */}
      <TopRankedAboutSection
        heading={data.Top_Ranked_About_Section.heading}
        paragraph={data.Top_Ranked_About_Section.paragraph}
        imageLink={data.Top_Ranked_About_Section.imageLink}
      />

      <SecurityGuardServicesSection />
      <SecurityGuardTeamUnmatched />
      <WhyChooseUsSection />
      <FaqsSection />
      <BlogsSection />
    </div>
  )
}
