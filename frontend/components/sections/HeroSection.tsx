import Button from '@/components/common/Button'
import Container from '@/components/common/Container'

const HeroSection = () => {
  return (
    <section className="relative h-dvh min-h-[600px] w-dvw">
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
      <div className="absolute inset-0 bg-linear-to-r from-black/90 to-transparent">
        <Container className="pt-20 grid h-full grid-cols-[700px_auto] items-center text-white">
          <div>
            <h1 className="text-6xl font-medium">
              Security Guard Company Los Angeles, California
            </h1>
            <h2 className="mt-2 text-3xl">
              Unmatched Security Guard Services For All Businesses Throughout
              California
            </h2>
            <p className="mt-4 text-lg">
              Our experts combine advanced technology with years of experience
              to deliver end-to-end protection, ensuring your business runs
              securely and without interruption.
            </p>
            <Button theme="primary" size="big" className="mt-6">
              Get Started Now
            </Button>
          </div>
        </Container>
      </div>
    </section>
  )
}

export default HeroSection
