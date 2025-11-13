'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'

import Card2 from '@/components/common/Card'
import Button from '@/components/common/Button'

import 'swiper/css'
import 'swiper/css/pagination'

type CardProps = {
  title: string
  image: string
  description: string
}

const Card = ({ title, description, image }: CardProps) => (
  <Card2 className="group relative p-0!">
    <span className="block h-96 cursor-pointer">
      <Image
        width={390}
        height={250}
        alt="image"
        className="h-64 w-full rounded-2xl object-cover duration-300 group-hover:scale-110"
        src={image}
      />

      <div className="absolute right-0 bottom-0 left-0 h-44 rounded-t-xl bg-white p-4 duration-300 group-hover:h-4/5">
        <div className="h-full overflow-hidden">
          <h3 className="text-primary line-clamp-2 text-lg font-medium duration-300">
            {title}
          </h3>

          <p className="mt-2 line-clamp-6">{description}</p>
          <Button className="mt-4 w-full" theme="primary">
            Read More
          </Button>
        </div>
      </div>
    </span>
  </Card2>
)

type Props = {
  blogs: {
    id: string
    title: string
    image: string
    description: string
  }[]
}

const BlogsSlider = ({ blogs }: Props) => {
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
        1200: { slidesPerView: 3 },
      }}
    >
      {blogs.map((blogs) => (
        <SwiperSlide key={blogs.id} className="mb-12">
          <Card {...blogs} />
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default BlogsSlider
