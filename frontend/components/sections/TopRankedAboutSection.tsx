import Image from 'next/image'

import Container from '@/components/common/Container'
import SectionHeading from '@/components/common/SectionHeading'

const TopRankedAboutSection = () => {
  return (
    <section className="py-6 md:md:py-12">
      <Container className="grid-cols-[500px_auto] gap-8 lg:grid">
        <Image
          width={600}
          height={600}
          alt="Professional security guard in Los Angeles"
          className="mx-auto h-auto w-full max-w-2xl rounded-lg object-cover"
          src="https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-a78c886/americanglobalsecurity.com/wp-content/uploads/2024/01/Design-3-Image.webp"
        />

        <div className="space-y-4">
          <SectionHeading>
            TOP RANKED SECURITY GUARD SERVICES COMPANY in LOS ANGELES
          </SectionHeading>
          <p>
            With <strong>45+ years of experience</strong>, American Global
            Security is a{' '}
            <strong>trusted Security Guard Company in Los Angeles</strong>. We
            carefully <strong>protect our customers’ assets</strong>. We assess
            each client’s security requirements and{' '}
            <strong>match them with proficient expert security guards</strong>{' '}
            to meet your specific needs. We provide{' '}
            <strong>
              professional security guard services in Los Angeles and across
              California
            </strong>
            . No matter your industry, we deliver{' '}
            <strong>tailored security solutions</strong> you can rely on. Our
            security guards are{' '}
            <strong>skilled, dependable, and thoroughly trained</strong>.
          </p>
          <p>
            We’re proud to serve a diverse range of industries offering reliable
            security solutions for <strong>residential communities</strong>,{' '}
            <strong>commercial spaces</strong>,
            <strong>construction sites</strong>,{' '}
            <strong>healthcare facilities</strong>,{' '}
            <strong>retail stores</strong>,<strong>warehouses</strong>,{' '}
            <strong>government buildings</strong>, and{' '}
            <strong>major event venues</strong>.
          </p>
          <p>
            What sets us apart from other security companies in Los Angeles is
            our{' '}
            <strong>
              commitment to making California a safer, more secure state for
              everyone who lives here
            </strong>
            .
          </p>
          <p>
            We have <strong>effective protection solutions</strong> for any
            situation that can potentially harm you or damage your premises.
            From providing <strong>professional, armed security</strong> to
            <strong>
              protecting our clients from fire accidents and evacuations
            </strong>
            , we are <strong>prepared for any situation</strong>.
          </p>
        </div>
      </Container>
    </section>
  )
}

export default TopRankedAboutSection
