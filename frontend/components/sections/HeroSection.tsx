import { FaArrowRight } from 'react-icons/fa'

import Button from '@/components/common/Button'
import Container from '@/components/common/Container'

const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] w-dvw md:h-dvh">
      <video
        autoPlay
        muted
        loop
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="https://americanglobalsecurity.com/wp-content/uploads/2025/07/videoplayback.webm"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-linear-to-r from-black/60 to-black/60 md:from-black/90 md:to-transparent">
        <Container className="grid h-full items-center pt-24 text-white md:pt-10 lg:grid-cols-[700px_auto]">
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-medium md:text-5xl lg:text-6xl">
              Security Guard Company Los Angeles, California
            </h1>
            <h2 className="mt-2 md:mt-6 md:text-3xl">
              Unmatched Security Guard Services For All Businesses Throughout
              California
            </h2>
            <p className="mt-4 md:text-lg">
              Our experts combine advanced technology with years of experience
              to deliver end-to-end protection, ensuring your business runs
              securely and without interruption.
            </p>
            <Button
              theme="primary"
              size="big"
              className="mx-auto mt-6 flex gap-2 md:mx-0"
            >
              Get Started Now
              <FaArrowRight className="-rotate-45 text-white" />
            </Button>
          </div>
        </Container>
      </div>
    </section>
  )
}

export default HeroSection
