import Card from '@/components/common/Card'
import Container from '@/components/common/Container'
import Icon1 from '@/frontend/icons/whyChooseUs/Icon1'
import Icon2 from '@/frontend/icons/whyChooseUs/Icon2'
import Icon3 from '@/frontend/icons/whyChooseUs/Icon3'
import Icon4 from '@/frontend/icons/whyChooseUs/Icon4'
import Icon5 from '@/frontend/icons/whyChooseUs/Icon5'
import Icon6 from '@/frontend/icons/whyChooseUs/Icon6'
import Icon7 from '@/frontend/icons/whyChooseUs/Icon7'
import Icon8 from '@/frontend/icons/whyChooseUs/Icon8'
import SectionHeading from '@/components/common/SectionHeading'

const items = [
  {
    title: 'NO LONG TERM CONTRACT',
    description:
      'Our security guard services in LA are available on a “trial basis.” No long term commitment is required! Our security solutions are customized.',
    Icon: (
      <Icon1 className="fill-primary duration-500 group-hover:bg-white group-hover:fill-white" />
    ),
  },

  {
    title: 'FULLY TRAINED SECURITY GUARDS',
    description:
      'American Global Security guards have passed a rigorous screening process, background checks, and drug testing, and received complete training. Learn More About Guard Training',
    Icon: (
      <Icon2 className="fill-primary duration-500 group-hover:bg-white group-hover:fill-white" />
    ),
  },

  {
    title: 'FULLY LICENSED, INSURED & BONDED',
    description:
      'American Global Security is fully Insured & Bonded. We carry an insurance policy that pays up to $1.5 Million (3,000,000.00) per occurrence in which it includes property damage, bodily injury, etc.',
    Icon: (
      <Icon3 className="fill-primary duration-500 group-hover:bg-white group-hover:fill-white" />
    ),
  },

  {
    title: '24/7 SECURITY GUARD SERVICES',
    description:
      'We use PatrolLIVE Service, which sends our security guard’s LIVE location and performance immediately to you. We also believe in communication & 24/7 availability to take your call.',
    Icon: (
      <Icon4 className="fill-primary duration-500 group-hover:bg-white group-hover:fill-white" />
    ),
  },

  {
    title: '24/7 DISPATCH',
    description:
      'American Global Security guards have passed a rigorous screening process, background checks, and drug testing, and received complete training.',
    Icon: (
      <Icon5 className="fill-primary duration-500 group-hover:bg-white group-hover:fill-white" />
    ),
  },

  {
    title: 'DEDICATION',
    description:
      'Our staff and security professionals are dedicated to protecting you, your family, your property, and your assets.',
    Icon: (
      <Icon6 className="fill-primary duration-500 group-hover:bg-white group-hover:fill-white" />
    ),
  },

  {
    title: 'PROFESSIONAL OFFICE MANAGEMENT & STAFF',
    description:
      'American Global Security provides professional service your satisfaction. Our work is always done in a timely manner and we are available 24/7 to meet your needs.',
    Icon: (
      <Icon7 className="fill-primary duration-500 group-hover:bg-white group-hover:fill-white" />
    ),
  },

  {
    title: 'PERSONALIZED SECURITY SERVICE',
    description:
      'We also provide a customized security plan based on your requirements. While we use your requirements, we train our selected guards who will then meet your expectations.',
    Icon: (
      <Icon8 className="fill-primary duration-500 group-hover:bg-white group-hover:fill-white" />
    ),
  },
]

type ItemCardProps = {
  title: string
  description: string
  Icon: React.ReactNode
}

const ItemCard = ({ title, description, Icon }: ItemCardProps) => {
  return (
    <Card className="group relative flex flex-col justify-between gap-6 bg-white text-left">
      <div className="relative z-20 grid items-center gap-4 sm:grid-cols-[100px_auto]">
        <div className="max-w-32 min-w-20 mx-auto sm:m-0">{Icon}</div>
        <div className="text-center sm:text-left">
          <div className="border-primary/10 mb-4 border-b pb-4 duration-500 group-hover:border-white/20">
            <h4 className="text-primary text-xl font-semibold duration-500 group-hover:text-white">
              {title}
            </h4>
          </div>
          <p className="line-clamp-7 font-medium duration-500 group-hover:text-white">
            {description}
          </p>
        </div>
      </div>

      <span className="text-primary/40 absolute right-6 bottom-6 z-10 text-7xl opacity-10">
        AGS
      </span>

      <div className="from-primary absolute inset-0 top-full h-full w-full rounded-xl bg-linear-to-r to-blue-400 duration-500 group-hover:top-0" />
    </Card>
  )
}

const WhyChooseUsSection = () => {
  return (
    <section className="bg-primary-light py-6 md:py-12">
      <Container className="text-center">
        <SectionHeading>
          WHY CHOOSE AMERICAN GLOBAL SECURITY GUARD COMPANY
        </SectionHeading>

        <p className="mt-3">
          Our experience in a wide range of industries ensures that our clients
          get the best results.
        </p>

        <div className="mt-8 grid gap-4 md:gap-6 lg:grid-cols-2">
          {items.map((item) => (
            <ItemCard key={item.title} {...item} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default WhyChooseUsSection
