import Image from 'next/image'
import type { ReactNode } from 'react'
import { MdEmail } from 'react-icons/md'
import type { IconType } from 'react-icons'
import { FaPhoneAlt } from 'react-icons/fa'
import { FaLocationDot } from 'react-icons/fa6'
import { GiCheckedShield } from 'react-icons/gi'
import { AiOutlineCopyright } from 'react-icons/ai'

import Container from '@/components/common/Container'
import NewsletterBarForm from '@/components/forms/NewsletterBarForm'
import SocialLInkBlocks from '@/components/specific/SocialLInkBlocks'
import type { SocialLinksType } from '@/components/specific/SocialLInkBlocks'

interface List {
  text: string
  Icon?: IconType
}

const List = ({ text, Icon }: List) => (
  <li className="flex cursor-pointer items-center gap-2">
    {Icon && <Icon />} {text}
  </li>
)

const Heading = ({ children }: { children: ReactNode }) => (
  <h4 className="mt-2 text-xl font-medium md:mt-8">{children}</h4>
)
const socialLinks: SocialLinksType = {
  x: '',
  tiktok: '',
  youtube: '',
  facebook: '',
  linkedIn: '',
  instagram: '',
}

const Footer = () => {
  return (
    <footer className="bg-primary relative mt-4 overflow-hidden">
      <div className="bg-primary-light py-2">
        <Container className="mx-auto max-w-6xl!">
          <NewsletterBarForm />
        </Container>
      </div>

      <Container className="relative z-10 pt-10! text-white">
        <div className="mb-4 grid gap-4 md:grid-cols-4">
          <div className="space-y-4">
            <div className="h-14 overflow-hidden">
              <Image
                src="https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-a78c886/americanglobalsecurity.com/wp-content/uploads/2023/04/LOGO-AGS.webp"
                alt="AGS"
                width={160}
                height={56}
                className="h-full w-[160px] object-cover object-top"
                style={{
                  filter: 'brightness(29.5) contrast(4.5)',
                }}
              />
            </div>
            <p className="space-y-4 leading-[30px] text-neutral-200">
              American Global Security is fully committed to prioritizing our
              clients’ safety above everything else. Our security guard services
              are highly trusted and reliable, which makes us a
              market-dominating security guard company in Los Angeles,
              California
            </p>
          </div>
          <div className="space-y-4">
            <Heading>Our Company</Heading>
            <ul className="space-y-2 text-neutral-200">
              {[
                'About',
                'News & Blog',
                'Join Team',
                'Privacy Policy',
                'Contact Us',
                'Sitemap',
                'License # 120021',
                'PPB #6792',
                'PPB #6797',
              ].map((t) => (
                <List text={t} key={t} />
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <Heading>Services</Heading>
            <ul className="space-y-2 text-neutral-200">
              {[
                'Fire Watch Security Guards',
                'Foot, Bike, and Golf Patrol',
                'Vehicle Patrol Security Guards',
                'Standing Guard',
                'Unarmed Security Guards',
                'Armed Security Guards',
                'Private Security Guard Services',
                'Parking Enforcement Services',
                'Traffic Control Security Services',
                'Crossing Guard Services',
              ].map((t) => (
                <List text={t} key={t} Icon={GiCheckedShield} />
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <Heading>Contact</Heading>
            <ul className="space-y-2 text-neutral-200">
              <List Icon={FaPhoneAlt} text="(877) 482-7343" />
              <List Icon={MdEmail} text="info@americanglobalsecurity.com" />
              <List
                Icon={FaLocationDot}
                text="9410 Topanga Canyon Blvd Ste 203 Chatsworth CA 91311"
              />
              <List
                Icon={FaLocationDot}
                text="3105 Fite Cir Ste. 106 Sacramento, CA 95827"
              />
              <List
                Icon={FaLocationDot}
                text="4505 Allstate Dr. Ste#210, Riverside, CA 92501"
              />
            </ul>
            <div className="flex gap-2"></div>
            <SocialLInkBlocks
              socialLinks={socialLinks}
              containerClassName="justify-center md:justify-start "
              className="text-primary bg-primary-light size-9 border-0"
            />
          </div>
        </div>
        <p className="text-center text-sm opacity-80">
          Copyright <AiOutlineCopyright className="inline" />{' '}
          {new Date().getFullYear()} AGS. All rights reserved .
        </p>
      </Container>

      <Image
        src="https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-a78c886/americanglobalsecurity.com/wp-content/uploads/2023/04/LOGO-AGS.webp"
        alt="AGS"
        width={600}
        height={600}
        className="absolute -bottom-10 right-10 w-[600px] opacity-5"
        style={{
          filter: 'brightness(29.5) contrast(4.5)',
        }}
      />

      <GiCheckedShield className="absolute left-20 bottom-0 z-0 size-96 text-white opacity-5" />
    </footer>
  )
}

export default Footer
