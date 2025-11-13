import type { Metadata } from 'next'
import { Sora } from 'next/font/google'

import { classnames } from '@/frontend/utils'
import Footer from '@/frontend/layout/Footer'
import Header from '@/frontend/layout/Header'

import './globals.css'

const sora = Sora({
  display: 'swap',
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'American Global Security',
  description:
    'Security Guard Company Los Angeles - Get 24/7 professional security guard services in Los Angeles, CA, to ensure the safety of your people, businesses & assets.',
  colorScheme: 'light',
  openGraph: {
    url: 'https://www.mohammadahmermalick.com/',
    type: 'article',
  },
  alternates: {
    canonical: 'https://www.mohammadahmermalick.com/',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en ">
      <body
        className={classnames(
          sora.className,
          'max-w-dvw overflow-x-hidden antialiased'
        )}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
