'use client'

import Link from 'next/link'
import Image from 'next/image'
import { MdEmail } from 'react-icons/md'
import { FaPhoneAlt } from 'react-icons/fa'
import { FaLocationDot } from 'react-icons/fa6'

import type { IconType } from 'react-icons'
import Drawer from '@/components/common/Modal'
import Button from '../components/common/Button'

interface List {
  text: string
  Icon?: IconType
}

const List = ({ text, Icon }: List) => (
  <li className="grid cursor-pointer grid-cols-[12px_auto] items-center gap-2 text-xs">
    {Icon && <Icon />} {text}
  </li>
)

type Prop = {
  isActive: boolean
  links: { name: string }[]
  setIsActive: (flag: boolean) => void
}

const HeaderDrawerNavigation = ({ links, isActive, setIsActive }: Prop) => {
  const closeModal = () => setIsActive(false)

  return (
    <Drawer
      drawer
      isOpen={isActive}
      setOpen={closeModal}
      className="max-w-40 min-w-80 p-0!"
    >
      <div className="shadow-primary/10 flex w-full items-center justify-between p-2 shadow-lg">
        <Link href="#">
          <Image
            width={112}
            height={40}
            alt="AutoRent"
            src="https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-a78c886/americanglobalsecurity.com/wp-content/uploads/2023/04/LOGO-AGS.webp"
          />
        </Link>
      </div>

      <nav className="mt-8 px-2">
        <div className="grid gap-4 rounded p-4">
          {links.map(({ name }) => (
            <Link
              href="#"
              onClick={closeModal}
              className="hover:text-primary text-black duration-150"
            >
              {name}
            </Link>
          ))}
          {['Join Team', 'News & Blog', 'Privacy Policy'].map((name) => (
            <Link
              href="#"
              key={name}
              onClick={closeModal}
              className="hover:text-primary text-black duration-150"
            >
              {name}
            </Link>
          ))}
        </div>
      </nav>

      <div className="m-4 space-y-3 border-t border-slate-200 pt-4">
        <Button size="small" theme="primary" className="w-full">
          Get a Quote
        </Button>
      </div>
      <div className="m-4 space-y-3 border-t border-slate-200 pt-4">
        <p className="text-lg font-semibold">{'Contact Us'}</p>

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
      </div>
    </Drawer>
  )
}

export default HeaderDrawerNavigation
