import React from 'react'
import assets from '../assets/assets'
import { motion } from 'motion/react'
const Footer = ({theme}) => {
  return (
    <motion.div 
      initial={{opacity: 0, y: 50}} 
      whileInView={{opacity: 1, y: 0}} 
      transition={{duration: 0.6, ease: 'easeOut'}} 
      viewport={{once: true, amount: 0.2}}
      className='bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40'
    >
        <div className='flex justify-between lg:items-center max-lg:flex-col gap-10'>
            <div className='space-y-5 text-sm text-gray-700 dark:text-gray-400'>
                <img src={theme==='dark' ? assets.logo_dark : assets.logo} className='w-32 sm:44' alt=" "/>
                <p className='max-w-md'>From strategy to execution, we craft digital solutiions that move your business forward.</p>

                <ul className='flex gap-8'>
                    <li><a className='hover:text-primary transition-colors' href="#hero " >Home</a></li>
                    <li><a className='hover:text-primary transition-colors' href="#services " >Services</a></li>
                    <li><a className='hover:text-primary transition-colors' href="#our-work " >Our Work</a></li>
                    <li><a className='hover:text-primary transition-colors' href="#contact-us " >Contact Us</a></li>
                </ul>
            </div>
            <div className='text-gray-600 dark:text-gray-400'>
                <h3 className='font-semibold'>Subscribe to our newsletter</h3>
                <p className='text-sm mt-2 mb-6'>The latest news, articles and resources sent to your inbox weekly.</p>
                <div className='flex gap-2 text-sm'>
                    <input type=" email" placeholder='Enter your email' className='w-full p-3 text-sm outline-none rounded
                    dark:text-gray-200 bg-transparent border border-gray-300 dark:border-gray-500 '/>
                    <button className='bg-primary text-white rounded px-6'> Subscribe </button>
                </div>

            </div>

        </div>

        <hr className='border-gray-300 dark:border-gray-600 my-6'></hr>

        <div className='flex flex-col sm:flex-row items-center justify-between gap-6 pb-10 text-sm text-gray-700 dark:text-gray-400'>
            <p className='order-3 sm:order-1 text-center'>Copyright 2026 © Agency.ai AdiDev. All rights reserved.</p>
            
            <div className='flex flex-wrap justify-center gap-6 order-1 sm:order-2'>
                <a href="#" className='hover:text-primary transition-colors'>Terms of service</a>
                <a href="#" className='hover:text-primary transition-colors'>Privacy policy</a>
                <a href="#" className='hover:text-primary transition-colors'>Cookie policy</a>
                <a href="#" className='hover:text-primary transition-colors'>Return policy</a>
            </div>

            <div className='flex items-center gap-5 order-2 sm:order-3'>
                <a href="#" className='p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:scale-110 transition-transform'>
                    <img src={assets.facebook_icon} className='w-4 dark:invert opacity-80 hover:opacity-100' alt="Facebook" />
                </a>
                <a href="#" className='p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:scale-110 transition-transform'>
                    <img src={assets.twitter_icon} className='w-4 dark:invert opacity-80 hover:opacity-100' alt="Twitter" />
                </a>
                <a href="#" className='p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:scale-110 transition-transform'>
                    <img src={assets.instagram_icon} className='w-4 dark:invert opacity-80 hover:opacity-100' alt="Instagram" />
                </a>
                <a href="#" className='p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:scale-110 transition-transform'>
                    <img src={assets.linkedin_icon} className='w-4 dark:invert opacity-80 hover:opacity-100' alt="LinkedIn" />
                </a>
            </div>
        </div>


    </motion.div>
  )
}

export default Footer