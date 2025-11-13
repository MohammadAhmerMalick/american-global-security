import { FaGun } from 'react-icons/fa6'
import { FaArrowRight } from 'react-icons/fa'
import { BsPersonStanding } from 'react-icons/bs'
import { GiPoliceCar, GiPoliceOfficerHead, GiWatchtower } from 'react-icons/gi'

import GolfCartIcon from '@/icons/GolfCartIcon'
import Button from '@/components/common/Button'
import Container from '@/components/common/Container'
import ServicesSlider from '@/components/specific/ServicesSlider'
import SectionHeading from '@/components/common/SectionHeading'

const data = [
  {
    id: '1',
    title: 'Unarmed Guard',
    Icon: <GiPoliceOfficerHead />,
    description:
      'Our specialized unarmed security services focus on proactive measures to identify & mitigate risks before they escalate. This approach helps minimize disturbances while ensuring a safe and secure environment. Our security guards are well-trained to handle all the complicated situations. Additionally, we provide them with appropriate training to keep them up to date and ensure they comply with industry standards. Their timely training programs include all the general security topics.',
  },
  {
    id: '2',
    title: 'Armed Guard',
    Icon: <FaGun />,
    description:
      'Hiring an armed security guard in Los Angeles costs far less than losing your investment. Armed security guards provide an effective way to ensure the safety of your property, family, employees, and clients. If you’re considering armed security guards in Los Angeles, American Global Security can help you understand the value of our service.',
  },
  {
    id: '3',
    title: 'Standing Guard',
    Icon: <BsPersonStanding />,
    description:
      'Standing security guard services are one of the most evident aspects that should be included in any security plan. Generally, a standing security guard is responsible for securing the entrances and exits of a building or property. Standing security guards provide continuous surveillance of a designated area, playing a crucial role in maintaining the safety and security of a property or building. With these standing guards, you can control access and reduce potential annoyances. They are the first point of contact for all visitors. Therefore, these security guards are expected to present themselves in a presentable and energetic manner to create a strong first impression of the entire business or organization.',
  },
  {
    id: '4',
    title: 'Golf Cart Patrol',
    Icon: (
      <GolfCartIcon
        size={40}
        className="group-hover:fill-primary fill-white duration-500 group-hover:bg-white"
      />
    ),
    description:
      'Golf cart patrols are particularly effective in enhancing security on large commercial and residential properties. Golf carts are also valuable for patrolling crowded or difficult-to-access areas that are challenging to navigate quickly.',
  },
  {
    id: '5',
    title: 'Patrol Services Division',
    Icon: <GiPoliceCar />,
    description:
      'We have covered whether you own residential, retail, industrial, or commercial property. Our team is dedicated to ensuring the safety and security of your valuable assets. With AGS, you can be assured that our customized mobile patrol services in Los Angeles are tailored to meet your specific security needs.  AGS goes the extra mile by offering a comprehensive range of security solutions.',
  },
  {
    id: '6',
    title: 'Fire Watch',
    Icon: <GiWatchtower />,
    description:
      'Every building should have proper measures to prevent fire-related accidents and emergencies. However, these measures shouldn’t be limited to sprinkler system alarms. In other words, fire prevention methods aren’t complete if no professional responds immediately in an emergency. To fill this gap, the companies require the assistance of professional fire watch security services. A fire watch security guard is a trained professional who can respond promptly to fire-related emergencies. They can also mitigate the damage caused by fire-related incidents within a property.',
  },
]

const SecurityGuardServicesSection = () => {
  return (
    <section className="bg-primary-light py-6 md:py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <hgroup className="space-y-1">
            <SectionHeading>Our Security Guard Services</SectionHeading>
            <SectionHeading headingLevel={3} className="text-lg! md:text-xl!">
              We give you the ability to focus on your family and your business.
            </SectionHeading>
          </hgroup>
          <Button theme="primary" className="mt-8 hidden gap-2 xl:flex">
            View All Services <FaArrowRight className="-rotate-45 text-white" />
          </Button>
        </div>

        <p className="my-4 hidden text-center md:block md:text-left">
          As our new client, American Global Security will offer you security
          guard services along with a complimentary on-site security evaluation.
          Our security guard services have won the trust of LA, California’s
          residents and we have grown our client base with unbeatable service
          quality. Our journey has been phenomenal as we have helped so many
          people feel safe while providing guards in their residential and
          commercial areas. If you’re searching for security guards near you,
          we’re here to provide dependable and professional protection. Get in
          touch with us to elevate the security of your premises and keep
          yourself and your loved ones safe and protected.
        </p>
      </Container>

      <Container>
        <ServicesSlider services={data} />

        <Button
          theme="primary"
          className="mx-auto mt-4 flex w-max gap-2 xl:hidden"
        >
          View All Services <FaArrowRight className="-rotate-45 text-white" />
        </Button>
      </Container>
    </section>
  )
}

export default SecurityGuardServicesSection
