import { type ReactNode } from 'react'

import { classnames } from '@/utils'

interface CardProps {
  id?: string
  className?: string
  children: ReactNode
}

const Card = ({ id, children, className }: CardProps) => {
  return (
    <div
      id={id}
      className={classnames(
        'hover:shadow-primary/20 overflow-hidden rounded-xl border border-neutral-100 p-8 duration-500 hover:shadow-xl',
        className
      )}
    >
      {children}
    </div>
  )
}

export default Card
