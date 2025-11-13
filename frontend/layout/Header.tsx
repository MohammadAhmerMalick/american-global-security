import Link from 'next/link'
import Image from 'next/image'

import Button from '@/components/common/Button'

const links = [
  { name: 'Home', link: '#' },
  { name: 'About', link: '#' },
  { name: 'Services', link: '#' },
  { name: 'Contact', link: '#' },
]
const NavLink = ({ name, link }: { name: string; link: string }) => {
  return (
    <li>
      <Link href={link}>{name}</Link>
    </li>
  )
}

const Header = () => {
  return (
    <header>
      <nav className="shadow-primary/10 fixed start-0 top-0 z-50 w-full border-b border-gray-200 bg-white shadow-lg dark:border-gray-600 dark:bg-gray-900">
        <div className="max-w-8xl mx-auto flex flex-wrap items-center justify-between p-4">
          <span className="flex items-center space-x-3 rtl:space-x-reverse">
            <Image
              width={300}
              height={300}
              src="https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-a78c886/americanglobalsecurity.com/wp-content/uploads/2023/04/LOGO-AGS.webp"
              className="h-12 w-auto"
              alt="Flowbite Logo"
            />
          </span>
          <div className="flex space-x-3 md:order-2 md:space-x-0 rtl:space-x-reverse">
            <Button size="big" theme="primary">
              Get a Quote
            </Button>
            <button
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg p-2 text-sm text-gray-500 hover:bg-gray-100 focus:ring-2 focus:ring-gray-200 focus:outline-none md:hidden dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
              aria-controls="navbar-sticky"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="h-5 w-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 17 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 1h15M1 7h15M1 13h15"
                />
              </svg>
            </button>
          </div>
          <div
            className="hidden w-full items-center justify-between md:order-1 md:flex md:w-auto"
            id="navbar-sticky"
          >
            <ul className="mt-4 flex flex-col rounded-lg border border-gray-100 bg-gray-50 p-4 font-medium md:mt-0 md:flex-row md:space-x-8 md:border-0 md:bg-white md:p-0 rtl:space-x-reverse dark:border-gray-700 dark:bg-gray-800 md:dark:bg-gray-900">
              {links.map(({ name, link }) => (
                <NavLink key={name} link={link} name={name} />
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
