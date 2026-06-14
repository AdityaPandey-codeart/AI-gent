import React, { useState, useRef } from 'react'


const ServiceCard = ({service, index}) => {

    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [visible, setVisible] = useState(false);

    const divRef = useRef(null);
    const handleMouseMove = (e) => {
        const bounds = divRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
    };

    return (
        <div 
            className='group relative overflow-visible rounded-lg transition-all duration-300'
            onMouseEnter={() => setVisible(true)} 
            onMouseLeave={() => setVisible(false)} 
            ref={divRef} 
            onMouseMove={handleMouseMove}>
            
            {/* Border gradient effect following cursor */}
            <div 
                className={`absolute -inset-1 rounded-lg pointer-events-none transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}
                style={{
                    background: `radial-gradient(circle at ${position.x}px ${position.y}px, rgba(59, 130, 246, 0.8), rgba(99, 102, 241, 0.3), transparent)`,
                    filter: 'blur(8px)'
                }}>
            </div>

            {/* Main card content */}
            <div className='relative bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 p-6 min-h-64'>
                <div className='relative z-10 flex gap-4 h-full'>
                    <div className='flex-shrink-0 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-lg p-3 group-hover:from-blue-200 group-hover:to-indigo-200 dark:group-hover:from-blue-800 dark:group-hover:to-indigo-800 transition-all duration-300'>
                        <img src={service.icon} alt="icon" className='w-12 h-12'/>
                    </div>

                    <div className='flex-1 min-w-0'>
                        <h3 className='font-semibold text-gray-900 dark:text-white text-base group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300'>{service.title}</h3>
                        <p className='text-sm mt-2 text-gray-600 dark:text-gray-400'>{service.description}</p>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default ServiceCard