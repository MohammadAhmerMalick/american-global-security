'use client'

import Image from 'next/image'
import { Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'

const ClientsSliderSection = () => {
  return (
    <section className="py-6 md:py-12">
      <Swiper
        loop
        dir="ltr"
        freeMode
        speed={5000}
        spaceBetween={24}
        autoplay={{ delay: 0 }}
        centerInsufficientSlides
        className="linear-swiper"
        modules={[Autoplay]}
        pagination={{ dynamicBullets: true }}
        breakpoints={{
          320: { slidesPerView: 2 },
          576: { slidesPerView: 3 },
          992: { slidesPerView: 4 },
          1200: { slidesPerView: 6 },
        }}
      >
        {Array(12)
          .fill(1)
          .map((_, i) => (
            <SwiperSlide
              style={{ transitionTimingFunction: 'linear' }}
              key={i}
              className="mb-8 pt-2 pb-6 text-center"
            >
              <Image
                alt="image"
                width={200}
                height={200}
                className="mx-auto h-20 w-40 object-contain md:h-16"
                src="https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-a78c886/americanglobalsecurity.com/wp-content/uploads/2023/05/BBB-Logo.webp"
              />
            </SwiperSlide>
          ))}
      </Swiper>
    </section>
  )
}

export default ClientsSliderSection
