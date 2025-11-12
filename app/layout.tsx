import type { Metadata } from 'next'
import { Sora } from 'next/font/google'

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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en light">
      <body className={`${sora.className} antialiased`}>
        <Header /> {children}
      </body>
    </html>
  )
}
