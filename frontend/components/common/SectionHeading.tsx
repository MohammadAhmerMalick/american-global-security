import type { ReactNode } from 'react'

import { classnames } from '@/utils'

interface SectionHeadingProps {
  className?: string
  children: ReactNode
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6
}

const SectionHeading = ({
  children,
  className,
  headingLevel = 2,
}: SectionHeadingProps) => {
  const Tag = `h${headingLevel}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

  return (
    <Tag
      className={classnames(
        'text-primary text-2xl font-medium md:text-4xl/snug',
        className
      )}
    >
      {children}
    </Tag>
  )
}

export default SectionHeading
