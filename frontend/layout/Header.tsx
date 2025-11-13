'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { AiOutlineMenu } from 'react-icons/ai'

import { classnames } from '@/utils'
import Button from '@/components/common/Button'
import useTopOffset from '@/hooks/useTopOffset'
import Container from '@/components/common/Container'
import HeaderDrawerNavigation from '@/frontend/layout/HeaderDrawerNavigation'

const links = [
  { name: 'Home' },
  { name: 'About' },
  { name: 'Services' },
  { name: 'Contact' },
]

const NavLink = ({ name, link }: { name: string; link: string }) => {
  return (
    <li>
      <Link href={link} className="px-2 py-1 font-medium text-black">
        {name}
      </Link>
    </li>
  )
}

const Header = () => {
  const { offset } = useTopOffset()

  const [isNavigationDrawerActive, setIsNavigationDrawerActive] =
    useState(false)

  return (
    <header
      className={classnames(
        'border-primary shadow-primary/5 fixed top-0 left-0 z-40 mx-auto w-full shadow-lg backdrop-blur-sm duration-300',
        offset > 100 ? 'bg-white/90 py-2 md:py-1' : 'bg-white py-4'
      )}
    >
      <Container className="py-0! font-normal">
        <div className="flex items-center justify-between gap-4">
          <Link href="3">
            <Image
              width={200}
              height={100}
              alt="AutoRent"
              src="https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-a78c886/americanglobalsecurity.com/wp-content/uploads/2023/04/LOGO-AGS.webp"
              className={classnames(
                'h-full w-full object-contain duration-300',
                offset > 100 ? 'max-w-28' : 'max-w-28 md:max-w-48'
              )}
            />
          </Link>
          <nav className="hidden h-14 items-center gap-4 text-black md:flex">
            <ul className="flex gap-4">
              {links.map(({ name }) => (
                <NavLink key={name} link="#" name={name} />
              ))}
            </ul>
          </nav>

          <div className="flex gap-4">
            <Button size="big" theme="primary" className="hidden md:block">
              Get a Quote
            </Button>

            <div className="flex items-center gap-4 md:hidden">
              <button
                onClick={() => setIsNavigationDrawerActive(true)}
                type="button"
                className="h-10 rounded-lg bg-white/10 px-4 py-1 text-2xl shadow duration-150"
              >
                <AiOutlineMenu />
              </button>
            </div>
          </div>
        </div>
      </Container>

      <HeaderDrawerNavigation
        isActive={isNavigationDrawerActive}
        setIsActive={setIsNavigationDrawerActive}
        links={links}
      />
    </header>
  )
}

export default Header
