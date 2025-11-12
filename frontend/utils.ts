import type { ReactNode } from 'react'
import type { ButtonProps } from 'react-aria-components'

export const classnames = (...args: unknown[]) => {
  return args
    .flat()
    .filter((x) => typeof x === 'string')
    .join(' ')
    .trim()
}

export interface CustButtonProps extends ButtonProps {
  isPending?: boolean
  size?: 'big' | 'small'
  theme?: 'primary' | 'primaryLight' | 'secondary' | 'secondaryLight'
  children: ReactNode
}

export const getButtonThemeColor = (theme: CustButtonProps['theme']) => {
  if (theme === 'primary')
    return 'border-primary bg-primary font-medium text-white'
  if (theme === 'secondary')
    return 'border-secondary bg-secondary font-medium text-white'
  if (theme === 'primaryLight')
    return 'border-primary-light bg-primary-light font-normal text-primary duration-300 hover:border-primary hover:bg-primary hover:text-white'
  if (theme === 'secondaryLight')
    return 'border-secondary-light bg-secondary-light font-normal text-secondary duration-300 hover:border-secondary hover:bg-secondary hover:text-white'

  return 'border-neutral-500 bg-white font-normal text-black'
}

export const getButtonSize = (size: CustButtonProps['size']) => {
  if (size === 'small') return 'h-9 text-sm'
  if (size === 'big') return 'h-12 text-base'

  return 'h-10 text-base'
}
