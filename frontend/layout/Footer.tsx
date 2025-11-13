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
    {Icon && <Icon className="w-8" />} {text}
  </li>
)

const Heading = ({ children }: { children: ReactNode }) => (
  <h4 className="mt-2 text-xl font-medium md:mt-0">{children}</h4>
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
    <footer className="bg-primary relative   overflow-hidden">
      <div className="bg-primary-light py-2 border-t border-primary/20">
        <Container>
          <NewsletterBarForm />
        </Container>
      </div>

      <Container className="relative z-10 pt-10! text-white">
        <div className="mb-4 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-4">
            <div className="h-14 overflow-hidden">
              <Image
                src="https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-a78c886/americanglobalsecurity.com/wp-content/uploads/2023/04/LOGO-AGS.webp"
                alt="AGS"
                width={160}
                height={56}
                className="h-full w-40 object-cover object-top"
                style={{
                  filter: 'brightness(29.5) contrast(4.5)',
                }}
              />
            </div>
            <p className="space-y-4 leading-[30px] text-neutral-200">
              American Global Security aims to place the bar high for personal
              protection solutions in California by using advanced methods,
              acquiring the greatest of expectations for our personnel with
              hands-on management and training. Our business is led by
              professionals in the field of security who are devoted to helping
              personal homeowners and enterprises.
            </p>
          </div>
          <div className="space-y-4 xl:pl-20">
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
        alt="AGS"
        width={600}
        height={600}
        className="absolute right-10 -bottom-10 hidden w-[600px] opacity-5 lg:block"
        src="https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-a78c886/americanglobalsecurity.com/wp-content/uploads/2023/04/LOGO-AGS.webp"
        style={{
          filter: 'brightness(29.5) contrast(4.5)',
        }}
      />

      <GiCheckedShield className="absolute bottom-0 left-20 z-0 size-96 text-white opacity-5" />
    </footer>
  )
}

export default Footer
