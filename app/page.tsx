import Image from 'next/image'

import Container from '@/components/common/Container'
import HeroSection from '@/components/sections/HeroSection'
import SectionHeading from '@/components/common/SectionHeading'
import ClientsSliderSection from '@/components/sections/ClientsSliderSection'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ClientsSliderSection />
      <Container className="grid grid-cols-[500px_auto] gap-8">
        <Image
          width={600}
          height={600}
          src="https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-a78c886/americanglobalsecurity.com/wp-content/uploads/2024/01/Design-3-Image.webp"
          alt="Professional security guard in Los Angeles"
          className="h-auto w-full rounded-lg object-cover"
        />

        <div className="space-y-4">
          <SectionHeading>
            TOP RANKED SECURITY GUARD SERVICES COMPANY in LOS ANGELES
          </SectionHeading>
          <p>
            With{' '}
            <strong className="font-medium text-black">
              45+ years of experience
            </strong>
            , American Global Security is a{' '}
            <strong className="font-medium text-black">
              trusted Security Guard Company in Los Angeles
            </strong>
            . We carefully{' '}
            <strong className="font-medium text-black">
              protect our customers’ assets
            </strong>
            . We assess each client’s security requirements and{' '}
            <strong className="font-medium text-black">
              match them with proficient expert security guards
            </strong>{' '}
            to meet your specific needs. We provide{' '}
            <strong className="font-medium text-black">
              professional security guard services in Los Angeles and across
              California
            </strong>
            . No matter your industry, we deliver{' '}
            <strong className="font-medium text-black">
              tailored security solutions
            </strong>{' '}
            you can rely on. Our security guards are{' '}
            <strong className="font-medium text-black">
              skilled, dependable, and thoroughly trained
            </strong>
            .
          </p>
          <p>
            We’re proud to serve a diverse range of industries offering reliable
            security solutions for{' '}
            <strong className="font-medium text-black">
              residential communities
            </strong>
            ,{' '}
            <strong className="font-medium text-black">
              commercial spaces
            </strong>
            ,
            <strong className="font-medium text-black">
              construction sites
            </strong>
            ,{' '}
            <strong className="font-medium text-black">
              healthcare facilities
            </strong>
            , <strong className="font-medium text-black">retail stores</strong>,
            <strong className="font-medium text-black">warehouses</strong>,{' '}
            <strong className="font-medium text-black">
              government buildings
            </strong>
            , and{' '}
            <strong className="font-medium text-black">
              major event venues
            </strong>
            .
          </p>
          <p>
            What sets us apart from other security companies in Los Angeles is
            our{' '}
            <strong className="font-medium text-black">
              commitment to making California a safer, more secure state for
              everyone who lives here
            </strong>
            .
          </p>
          <p>
            We have{' '}
            <strong className="font-medium text-black">
              effective protection solutions
            </strong>{' '}
            for any situation that can potentially harm you or damage your
            premises. From providing{' '}
            <strong className="font-medium text-black">
              professional, armed security
            </strong>{' '}
            to
            <strong className="font-medium text-black">
              protecting our clients from fire accidents and evacuations
            </strong>
            , we are{' '}
            <strong className="font-medium text-black">
              prepared for any situation
            </strong>
            .
          </p>
        </div>
      </Container>
    </main>
  )
}
