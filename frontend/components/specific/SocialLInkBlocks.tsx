'use client'

import {
  FaTiktok,
  FaYoutube,
  FaXTwitter,
  FaFacebookF,
  FaLinkedinIn,
  FaSquareInstagram,
} from 'react-icons/fa6'
import { useState } from 'react'
import { type IconType } from 'react-icons'

import { classnames } from '@/utils'

interface BlockProps {
  link: string
  label: string
  Icon: IconType
  className?: string
}

const Block = ({ Icon, label, link, className }: BlockProps) => {
  return (
    <a
      href={link}
      title={`${label} Link`}
      aria-label={`${label} Link`}
      className={classnames(
        'hover:border-primary hover:bg-primary flex size-10 items-center justify-center rounded-lg border border-neutral-200 text-lg shadow duration-300 hover:text-white',
        className
      )}
    >
      <Icon />
    </a>
  )
}

export type SocialLinksType = {
  x: string
  tiktok: string
  youtube: string
  facebook: string
  linkedIn: string
  instagram: string
}

type SocialLInkBlocksProps = {
  className?: string
  containerClassName?: string
  socialLinks?: SocialLinksType
}

const SocialLInkBlocks = ({
  className,
  socialLinks,
  containerClassName,
}: SocialLInkBlocksProps) => {
  const [x, setX] = useState(socialLinks?.x || '')
  const [tiktok, setTiktok] = useState(socialLinks?.tiktok || '')
  const [youtube, setYoutube] = useState(socialLinks?.youtube || '')
  const [facebook, setFacebook] = useState(socialLinks?.facebook || '')
  const [linkedIn, setLinkedin] = useState(socialLinks?.linkedIn || '')
  const [instagram, setInstagram] = useState(socialLinks?.instagram || '')

  return (
    <div className={classnames('flex gap-2', containerClassName)}>
      <Block
        Icon={FaFacebookF}
        className={className}
        link={facebook}
        label="facebook"
      />
      <Block
        Icon={FaSquareInstagram}
        className={className}
        link={instagram}
        label="instagram"
      />
      <Block
        Icon={FaYoutube}
        className={className}
        link={youtube}
        label="youtube"
      />
      <Block link={x} label="x" className={className} Icon={FaXTwitter} />
      <Block
        Icon={FaTiktok}
        className={className}
        link={tiktok}
        label="tiktok"
      />
      <Block
        Icon={FaLinkedinIn}
        className={className}
        link={linkedIn}
        label="linkedIn"
      />
    </div>
  )
}

export default SocialLInkBlocks
