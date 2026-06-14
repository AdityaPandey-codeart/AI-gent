import React from 'react'
import assets from '../assets/assets'
import { motion } from 'motion/react'
import Title from './Title'
import ServiceCard from './ServiceCard'

const Services = () => {

    const servicesData=[
        {
            title: 'Advertising',
            description: 'We turn bold ideas into powerful digital solutions that connect, engage... and inspire. Our team of creative thinkers and tech wizards craft digital experiences that captivate audiences and drive results.',
            icon: assets.ads_icon
        },
          {
            title: 'Content Marketing',
            description: 'We help you execute your plan and deliver results. Our team of creative thinkers and tech wizards craft digital experiences that captivate audiences and drive results.',

            icon: assets.marketing_icon
        },
             {
            title: 'Content Writing',
            description: 'We help you to create a marketing strategy that delivers results. Our team of creative thinkers and tech wizards craft digital experiences that captivate audiences and drive results.',
            icon: assets.content_icon
        },
          {
            title: 'Social Media',
            description: 'We help you to build a strong social media presence and deliver results. Our team of creative thinkers and tech wizards craft digital experiences that captivate audiences and drive results.',

            icon: assets.social_icon
        },
    ]
  return (
    <motion.div 
      id='services' 
      initial={{opacity: 0, y: 50}} 
      whileInView={{opacity: 1, y: 0}} 
      transition={{duration: 0.6, ease: 'easeOut'}} 
      viewport={{once: true, amount: 0.2}}
      className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-20 text-gray-700 dark:text-white'
    >
        <img src={assets.bgImage2} alt="" className='absolute -top-110 -left-70 -z-10 dark:hidden' />

        <Title title='How can we help?' desc='From Strategy to execution, we craft digital solutions that move your business forward.'/>

        <div className='flex flex-col md:grid grid-cols-2'>
            {servicesData.map((service, index) => (
                <ServiceCard key={index} service={service} index={index} />
            ))}
        </div>

    </motion.div>
  )
}

export default Services