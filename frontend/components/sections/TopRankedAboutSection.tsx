'use client'

import Image from 'next/image'
import DOMPurify from 'dompurify'

import Container from '@/components/common/Container'
import SectionHeading from '@/components/common/SectionHeading'

type Props = {
  heading: string
  paragraph: string
  imageLink: {
    alt: string
    link: string
  }
}

const TopRankedAboutSection = ({ heading, paragraph, imageLink }: Props) => {
  const sanitizedHtml = DOMPurify.sanitize(paragraph)

  return (
    <section className="py-6 md:md:py-12">
      <Container className="grid-cols-[500px_auto] gap-8 lg:grid">
        <Image
          width={600}
          height={600}
          alt={imageLink.alt}
          src={imageLink.link}
          className="mx-auto h-auto w-full max-w-2xl rounded-lg object-cover"
        />

        <div className="space-y-4">
          <SectionHeading>{heading}</SectionHeading>
          <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
        </div>
      </Container>
    </section>
  )
}

export default TopRankedAboutSection
