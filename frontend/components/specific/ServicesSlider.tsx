'use client'

import Link from 'next/link'
import { FaArrowRight } from 'react-icons/fa6'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/pagination'

type CardProps = {
  title: string
  description: string
  Icon: React.ReactNode
}

const Card = ({ title, Icon, description }: CardProps) => (
  <div className="group hover:shadow-primary/20 relative flex min-h-96 flex-col justify-between gap-6 overflow-hidden rounded-xl bg-white p-8 duration-500 hover:shadow-xl">
    <div className="relative z-10">
      <div className="border-primary/10 mb-4 flex items-center justify-between border-b pb-4 duration-500 group-hover:border-white/20">
        <h4 className="text-xl font-semibold text-black duration-500 group-hover:text-white">
          {title}
        </h4>

        <Link
          href="#"
          className="text-primary border-primary/10 -rotate-45 rounded-full border bg-white p-3 duration-500 hover:rotate-0"
        >
          <FaArrowRight />
        </Link>
      </div>
      <p className="line-clamp-7 font-medium duration-500 group-hover:text-white">
        {description}
      </p>
    </div>

    <div className="bg-primary group-hover:text-primary relative z-10 flex size-14 items-center justify-center rounded-full text-3xl text-white duration-500 group-hover:bg-white">
      {Icon}
    </div>

    <div className="from-primary absolute inset-0 top-full h-full w-full rounded-xl bg-linear-to-r to-blue-400 duration-500 group-hover:top-0" />
  </div>
)

type Props = {
  services: {
    id: string
    title: string
    description: string
    Icon: React.ReactNode
  }[]
}

const ServicesSlider = ({ services }: Props) => {
  return (
    <Swiper
      loop
      dir="ltr"
      spaceBetween={24}
      autoplay={{ delay: 4000 }}
      modules={[Pagination, Autoplay]}
      pagination={{ dynamicBullets: true }}
      breakpoints={{
        576: { slidesPerView: 2 },
        992: { slidesPerView: 3 },
        1200: { slidesPerView: 4 },
      }}
    >
      {services.map((service) => (
        <SwiperSlide key={service.id} className="mb-12">
          <Card {...service} />
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default ServicesSlider
