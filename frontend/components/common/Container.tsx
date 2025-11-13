import type { ReactNode } from 'react'

import { classnames } from '@/utils'

interface ContainerProps {
  children: ReactNode
  className?: string
}

const Container = ({ children, className = '' }: ContainerProps) => {
  return (
    <div
      className={classnames(
        'max-w-8xl mx-auto px-4 py-3 text-neutral-700 md:px-10 text-base/relaxed',
        className
      )}
    >
      {children}
    </div>
  )
}

export default Container
