import React, { useState, useRef, useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx';
import Trustedby from './components/Trustedby.jsx';
import Services from './components/Services.jsx';
import OurWork from './components/OurWork.jsx';
import Teams from './components/Teams.jsx';
import ContactUs from './components/ContactUs.jsx';
import Footer from './components/Footer.jsx';
import { Toaster } from 'react-hot-toast';

const App = () => {

  const dotRef = useRef(null)
  const outlineRef = useRef(null)

  useEffect(() => {
    const moveCursor = (e) => {
      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 6}px, ${e.clientY - 6}px, 0)`;
        outlineRef.current.style.transform = `translate3d(${e.clientX - 20}px, ${e.clientY - 20}px, 0)`;
      }
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  return (
    <div className='bg-white dark:bg-black relative'>
      <Toaster/>
      <Navbar theme={theme} setTheme={setTheme} />

      <Hero />
      <Trustedby />
      <Services />
      <OurWork />
      <Teams/> 
      <ContactUs/>
      <Footer theme={theme}/>
      {/* Custom Cursor Ring */}
      <div ref={outlineRef} className='fixed top-0 left-0 h-10 w-10 rounded-full
      border border-primary pointer-events-none z-[9999] transition-transform duration-300 ease-out'>
      </div>
      
      {/*Custom Cursor Dot */}
      <div ref={dotRef} className='fixed top-0 left-0 h-3 w-3 rounded-full
      bg-primary pointer-events-none z-[9999]'></div>
    </div>
  )
}

export default App