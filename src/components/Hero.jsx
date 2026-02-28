import React from 'react'
import assets from '../assets/assets'

const Hero = () => {

  const logos = [assets.airbnb_logo, assets.microsoft_logo, assets.rakuten_logo, assets.zoom_logo, assets.coinbase_logo, assets.google_logo];
  return (

  <section className="w-full px-4 py-12 md:px-6 lg:px-12 lg:py-20 overflow-hidden">
    <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          .animate-marquee {
            display: flex;
            width: max-content;
            animation: scroll 25s linear infinite;
          }
        `}
      </style>
    
    <div className='flex flex-col justify-center items-center px-5 pt-25 bg-white dark:bg-gray-900'>

        <div className='text-gray-700 dark:text-white text-xs flex inline-flex items-center justify-center gap-2 border border-gray-500 dark:border-white rounded-full px-2 py-1 pr-4'>
            <img src={assets.group_profile} alt="" className='w-18 h-6'/>
            <p className=''>Trusted by 10k+ people</p>
        </div>

        <div className='w-full py-3 text-center text-5xl font-bold dark:text-white sm:text-6xl md:w-3/4 xl:w-2/4'>
            <h1>
                Turning imagination into <span className='text-primary'> digital</span> impact.
            </h1>
        </div>

        <div className='w-2/3 py-3 text-center text-sm font-medium text-gray-600 dark:text-white sm:w-3/5 md:w-2/5'>
          <p>creating meaningful connections and turning big ideas into interactive digital experience</p>
        </div>

        <div>
          <img src={assets.hero_img} alt="" className='w-4/5 mx-auto' />
        </div>

  {/* --- REFINED AUTO-SCROLLING LOGOS --- */}
        <div className="mt-16 md:mt-20 lg:mt-32 pt-8 md:pt-12">
          <p className="mb-5 text-center text-gray-700 dark:text-white">
            Trusted by Leading Companies
          </p>
          
          <div className="relative overflow-hidden">
            <div className="animate-marquee">
              {/* First Set */}
              <div className="flex items-center gap-8 md:gap-16 lg:gap-24 px-6 md:px-12">
                {logos.map((logo, index) => (
                  <img 
                    key={`logo-1-${index}`} 
                    src={logo} 
                    alt="Brand Logo" 
                    className="h-auto w-auto max-h-8 md:max-h-12 object-contain flex-shrink-0" 
                  />
                ))}
              </div>
              {/* Duplicate Set for Loop */}
              <div className="flex items-center gap-8 md:gap-16 lg:gap-24 px-6 md:px-12">
                {logos.map((logo, index) => (
                  <img 
                    key={`logo-2-${index}`} 
                    src={logo} 
                    alt="Brand Logo" 
                    className="h-8 w-auto max-h-8 md:max-h-12 object-contain flex-shrink-0" 
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
</section>
  )
}

export default Hero
