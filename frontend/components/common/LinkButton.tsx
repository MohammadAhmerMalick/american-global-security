import Link from 'next/link'
import { type Url } from 'next/dist/shared/lib/router/router'
import { type HTMLAttributeAnchorTarget, type ReactNode } from 'react'

import { type CustButtonProps } from '@/components/common/Button'
import { classnames, getButtonSize, getButtonThemeColor } from '@/utils'

interface LinkButtonProps {
  href: Url
  className?: string
  ariaLabel?: string
  children: ReactNode
  size?: CustButtonProps['size']
  theme?: CustButtonProps['theme']
  target?: HTMLAttributeAnchorTarget
}

const LinkButton = ({
  href,
  size,
  theme,
  target,
  children,
  ariaLabel,
  className = '',
}: LinkButtonProps) => {
  return (
    <Link
      href={href}
      target={target}
      aria-label={ariaLabel}
      className={classnames(
        'shadow-primary/20 flex min-w-max items-center justify-center gap-2 rounded-lg border px-6 text-nowrap shadow duration-150',
        'hover:shadow-primary/20 hover:shadow-md hover:brightness-110',
        'active:brightness-125!',
        getButtonThemeColor(theme),
        getButtonSize(size),
        className
      )}
    >
      {children}
    </Link>
  )
}

export default LinkButton
