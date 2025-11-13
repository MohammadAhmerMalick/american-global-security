import Link from 'next/link'
import Image from 'next/image'

import Container from '@/components/common/Container'
import SectionHeading from '@/components/common/SectionHeading'

const SecurityGuardTeamUnmatched = () => {
  return (
    <section className="py-6 md:md:py-12">
      <Container className="flex grid-cols-[auto_500px] flex-col-reverse gap-8 lg:grid">
        <div className="space-y-4">
          <SectionHeading>
            What Makes Our Los Angeles Security Guard Team Unmatched?
          </SectionHeading>
          <p>
            American Global Security is fully committed to prioritizing our
            clients’ safety above everything else. Our security guard services
            are highly trusted and reliable, which makes us a{' '}
            <strong>
              market-dominating security guard company in Los Angeles,
              California.
            </strong>{' '}
            <strong>
              AGS ensures you and your employees feel safe and protected around
              the clock with our 24/7 security services.
            </strong>{' '}
            We employ{' '}
            <strong>different approaches for various situations</strong>,
            recognizing that a single safety solution may not always be
            sufficient to secure your premises.{' '}
            <strong>Need trusted protection?</strong>
          </p>
          <p>
            Our LA security guards are{' '}
            <strong>
              extensively trained in threat assessment, emergency response, and
              customer service
            </strong>
            , ensuring that every client receives top-tier protection with
            professionalism and respect. From{' '}
            <strong>
              standing guards to mobile patrols and specialized protection
            </strong>
            , our services are{' '}
            <strong>tailored to your specific environment</strong>—ensuring
            top-level services every time.
          </p>
          <p>
            We leverage the{' '}
            <strong>
              latest security technologies, including real-time reporting tools
              and GPS tracking
            </strong>
            , to boost <strong>operational efficiency</strong> and keep our
            clients constantly informed. This modern approach, combined with our
            traditional values of <strong>integrity and vigilance</strong>,
            enables us to deliver a{' '}
            <strong>comprehensive and dependable security solution</strong>.
          </p>
          <p>
            <strong>
              <Link
                href="/contact-us"
                className="text-primary underline underline-offset-4"
              >
                Hire the top-rated security guard company near you
              </Link>
            </strong>{' '}
            for reliable and professional services tailored to your specific
            needs.{' '}
            <strong>
              <Link
                href="/contact-us"
                className="text-primary underline underline-offset-4"
              >
                Contact us today!
              </Link>
            </strong>
          </p>
        </div>

        <Image
          width={600}
          height={600}
          alt="Professional security guard in Los Angeles"
          className="mx-auto h-auto w-full max-w-2xl rounded-lg object-cover"
          src="https://americanglobalsecurity.com/wp-content/uploads/2023/05/AGS-april-shoot-2021-37-1638x2048-1-1-819x1024.webp"
        />
      </Container>
    </section>
  )
}

export default SecurityGuardTeamUnmatched
