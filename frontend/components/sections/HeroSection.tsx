import { FaArrowRight } from 'react-icons/fa'

import Container from '@/components/common/Container'
import LinkButton from '@/components/common/LinkButton'

type Props = {
  link: string
  heading: string
  paragraph: string
  subheading: string
  cta: {
    text: string
    link: string
  }
}

const HeroSection = ({ cta, heading, subheading, paragraph }: Props) => {
  return (
    <section className="relative min-h-[600px] w-dvw md:h-dvh">
      <video
        loop
        muted
        autoPlay
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="https://americanglobalsecurity.com/wp-content/uploads/2025/07/videoplayback.webm"
          type="video/webm"
        />
      </video>

      <div className="absolute inset-0 bg-linear-to-r from-black/60 to-black/60 md:from-black/90 md:to-transparent">
        <Container className="grid h-full items-center pt-24 text-white md:pt-10 lg:grid-cols-[700px_auto]">
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-medium md:text-5xl lg:text-6xl">
              {heading}
            </h1>
            <h2 className="mt-2 md:mt-6 md:text-3xl">{subheading}</h2>
            <p className="mt-4 md:text-lg">{paragraph}</p>
            <LinkButton
              size="big"
              theme="primary"
              href={cta.link}
              className="mx-auto mt-6 flex max-w-max gap-2 md:mx-0"
            >
              {cta.text}
              <FaArrowRight className="-rotate-45 text-white" />
            </LinkButton>
          </div>
        </Container>
      </div>
    </section>
  )
}

export default HeroSection
