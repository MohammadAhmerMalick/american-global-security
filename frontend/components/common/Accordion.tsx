'use client'

import { Button } from 'react-aria-components'
import { useState, type ReactNode } from 'react'
import { FaMinus, FaPlus } from 'react-icons/fa6'

import { classnames } from '@/utils'

interface AccordionProps {
  heading: string
  children: ReactNode
  defaultExpanded?: boolean
}
const Accordion = ({
  heading,
  children,
  defaultExpanded = false,
}: AccordionProps) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded)

  return (
    <div
      className={classnames(
        'bg-primary-light hover:shadow-primary/20 overflow-hidden rounded-xl border border-neutral-100 duration-300 hover:shadow',
        isExpanded ? 'bg-primary-light' : 'white'
      )}
    >
      <Button
        onPress={() => setIsExpanded(!isExpanded)}
        className={classnames(
          'w-full p-4 text-left text-base font-medium duration-300 md:text-lg',
          isExpanded ? 'text-primary' : 'text-black'
        )}
      >
        <span className="flex items-center justify-between gap-4">
          {heading}
          <span className="bg-primary rounded-md p-2 text-white">
            {isExpanded ? <FaMinus /> : <FaPlus />}
          </span>
        </span>
      </Button>
      <div
        style={{ height: 'calc-size(auto, size)' }}
        className={classnames(
          'border-primary/10 border-t px-4 duration-300',
          isExpanded ? 'translate-y-0 py-4' : 'h-0! translate-y-1'
        )}
      >
        <p className=" ">{children}</p>
      </div>
    </div>
  )
}

export default Accordion
