import { GiPoliceOfficerHead } from 'react-icons/gi'

import Button from '@/components/common/Button'
import Container from '@/components/common/Container'
import BlogsSlider from '@/components/specific/BlogsSlider'
import SectionHeading from '@/components/common/SectionHeading'

const data = [
  {
    id: '1',
    title: 'Where to Find Private Security Guards For Hire in San Diego, CA',
    image:
      'https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-5198821/americanglobalsecurity.com/wp-content/uploads/2025/11/Private-Security-Guards-For-Hire-San-Diego-CA-1024x683.webp',
    description:
      'When it comes to safety, San Diego residents and business owners know the value of reliable private security services. Whether it’s protecting commercial properties in Downtown San Diego, residential areas in La Jolla, or event venues near Balboa Park, having trained private security guards in San Diego ensures peace of mind around the clock.',
  },
  {
    id: '2',
    title: 'Why Hire Mobile Patrol Security Services in Sacramento, CA?',
    image:
      'https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-5198821/americanglobalsecurity.com/wp-content/uploads/2025/10/Hire-Mobile-Patrol-Security-Services-in-Sacramento-1024x683.webp',
    description:
      'When it comes to safety, San Diego residents and business owners know the value of reliable private security services. Whether it’s protecting commercial properties in Downtown San Diego, residential areas in La Jolla, or event venues near Balboa Park, having trained private security guards in San Diego ensures peace of mind around the clock.',
  },
  {
    id: '3',
    title:
      'Hire Professional Healthcare Security Guards for Hospitals and Medical Centers',
    image:
      'https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-5198821/americanglobalsecurity.com/wp-content/uploads/2025/10/Healthcare-Security-Guards-for-Hospitals-and-Medical-Centers-1024x683.webp',
    description:
      'When it comes to safety, San Diego residents and business owners know the value of reliable private security services. Whether it’s protecting commercial properties in Downtown San Diego, residential areas in La Jolla, or event venues near Balboa Park, having trained private security guards in San Diego ensures peace of mind around the clock.',
  },
  {
    id: '4',
    title: 'Cannabis Dispensary Security: Why Hiring Guards Is Worth It?',
    image:
      'https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-5198821/americanglobalsecurity.com/wp-content/uploads/2025/10/Cannabis-Dispensary-Security-1024x683.png',
    description:
      'When it comes to safety, San Diego residents and business owners know the value of reliable private security services. Whether it’s protecting commercial properties in Downtown San Diego, residential areas in La Jolla, or event venues near Balboa Park, having trained private security guards in San Diego ensures peace of mind around the clock.',
  },
  {
    id: '5',
    title: 'Where to Find Private Security Guards For Hire in San Diego, CA',
    image:
      'https://cdn-hgnnl.nitrocdn.com/YGkiZkJkaEiaIKxAeASAcKxQDUAEWNoj/assets/images/optimized/rev-5198821/americanglobalsecurity.com/wp-content/uploads/2025/11/Private-Security-Guards-For-Hire-San-Diego-CA-1024x683.webp',
    description:
      'When it comes to safety, San Diego residents and business owners know the value of reliable private security services. Whether it’s protecting commercial properties in Downtown San Diego, residential areas in La Jolla, or event venues near Balboa Park, having trained private security guards in San Diego ensures peace of mind around the clock.',
  },
]

const BlogsSection = () => {
  return (
    <section className="bg-primary-light py-12">
      <Container>
        <div className="flex items-center justify-between gap-4">
          <hgroup className="space-y-1">
            <SectionHeading>Our Latest Blogs</SectionHeading>
            <SectionHeading headingLevel={3} className="text-xl!">
              Stay updated with the latest Blogs
            </SectionHeading>
          </hgroup>
          <Button theme="primary">View All Blogs</Button>
        </div>
      </Container>

      <Container>
        <BlogsSlider blogs={data} />
      </Container>
    </section>
  )
}

export default BlogsSection
