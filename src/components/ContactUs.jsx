import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast';
import { motion } from 'motion/react'

const ContactUs = () => {
  const onSubmit = async (event) => {
   event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "617df559-99c3-449b-85e4-79739d1e4982");

    try{
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data.success){
    toast.success("Thank you for your submission, Form Submitted Successfully!")
      event.target.reset();
    } else {
    toast.error(data.message)
    }
    } catch (error){
       toast.error(error.message)

    }
  };

  return (
    <motion.div 
      id="contact-us" 
      initial={{opacity: 0, y: 50}} 
      whileInView={{opacity: 1, y: 0}} 
      transition={{duration: 0.6, ease: 'easeOut'}} 
      viewport={{once: true, amount: 0.2}}
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-500 dark:text-white"
    >
      <Title
        title="Reach out to us"
        desc={
          'From strategy to execution, we are here to help you achieve your goals. Contact us today to learn more about our services and how we can help your business grow.'
        }
      />
        <form  onSubmit= {onSubmit} className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full'>
            <div>
                <p className='mb-2 text-sm font-medium'>Your name</p>
                <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
                    <img src={assets.person_icon} alt="" />
                    <input name="name" type="text" placeholder='Enter your name' className='w-full p-3 text-sm outline-none required'/>
                </div>
            </div>
              <div>
                <p className='mb-2 text-sm font-medium'>E-mail id</p>
                <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
                    <img src={assets.email_icon} alt="" />
                    <input name="email" type="email" placeholder='Enter your email' className='w-full p-3 text-sm outline-none required'/>
                </div>
            </div>

            <div className='sm:col-span-2'>
                <p className='mb-2 text-sm font-medium'>Your message</p>
                <textarea name="message" rows={8} placeholder='Type your message here' className='w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 required'></textarea>

            </div>
            <button type='submit' className='w-max flex gap-2 bg-primary text-white
            text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all'>Submit<img src={assets.arrow_icon} alt="" className='w-4'/></button>
        </form>


    </motion.div>
  )
}


export default ContactUs