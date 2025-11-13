import { FaArrowRight } from 'react-icons/fa6'

import Button from '@/components/common/Button'
import Container from '@/components/common/Container'
import SectionHeading from '@/components/common/SectionHeading'
import FaqsListingBlock from '@/components/specific/FaqsListingBlock'

const data = [
  {
    id: '1',
    question: 'Why is cybersecurity important for my business?',
    answer: `We work with business across various industr including finance, healthcare, e-commerce, and technology, tailoring solutions to meet each sector's unique security needs.`,
  },
  {
    id: '2',
    question: 'What industries do you provide cybersecurity services for?',
    answer: `We work with business across various industr including finance, healthcare, e-commerce, and technology, tailoring solutions to meet each sector's unique security needs.`,
  },
  {
    id: '3',
    question: 'Do small businesses really need cybersecurity?',
    answer: `We work with business across various industr including finance, healthcare, e-commerce, and technology, tailoring solutions to meet each sector's unique security needs.`,
  },
  {
    id: '4',
    question: 'How quickly can you respond to a cyber threat?',
    answer: `We work with business across various industr including finance, healthcare, e-commerce, and technology, tailoring solutions to meet each sector's unique security needs.`,
  },
  {
    id: '5',
    question: 'Is your solution customizable for my industry?',
    answer: `We work with business across various industr including finance, healthcare, e-commerce, and technology, tailoring solutions to meet each sector's unique security needs.`,
  },
]

const FaqsSection = () => {
  return (
    <section className="py-6 md:py-12">
      <Container className="grid gap-8 xl:grid-cols-[600px_auto]">
        <div className="space-y-4 text-center xl:text-left">
          <SectionHeading>Everything you want to know about AGS</SectionHeading>
          <p>
            American Global Security provides 24/7 security guard services to a
            wide range of industries. We have a full range of services to choose
            from and are equipped to provide a specialized security solution for
            each industry.
          </p>
          <Button theme="primary" className="mt-8 hidden gap-2 xl:flex">
            View All FAQs <FaArrowRight className="-rotate-45 text-white" />
          </Button>
        </div>
        <FaqsListingBlock data={data} />

        <Button theme="primary" className="mx-auto flex w-max gap-2 xl:hidden">
          View All FAQs <FaArrowRight className="-rotate-45 text-white" />
        </Button>
      </Container>
    </section>
  )
}

export default FaqsSection
