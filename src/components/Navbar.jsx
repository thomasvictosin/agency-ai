import React, { useState } from 'react'
import assets from '../assets/assets'

const Navbar = ({theme, setTheme}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className='flex justify-between items-center px-2 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-50 font-medium bg-white/50 dark:bg-gray-900/90 backdrop-blur-xl'>
      <div> 
        <img src={theme === 'dark'? assets.logo_dark : assets.logo} className='w-32 sm:w-40' alt='logo'/>
      </div>

      <div className={`text-gray-700 dark:text-white sm:text-sm flex sm:items-center gap-5 transition-all ${!isMenuOpen ? 'max-sm:w-0 max-sm:hidden' : 'max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:w-2/3 max-sm:flex-col max-sm:bg-primary max-sm:text-white max-sm:pt-20 max-sm:pl-10 max-sm:z-50'}`}>

        {/* Mobile close icon */}
        <img src={assets.close_icon} alt="menu" className='w-6 h-6 absolute top-4 right-4 sm:hidden' onClick={()=> setIsMenuOpen(false)}/>


        {/* Nav links */}
        <a href="#home" className="sm:hover:border-b-2 sm:border-text-gray-700 dark:hover:border-white">Home</a>
        <a href="#service" className="sm:hover:border-b-2 sm:border-text-gray-700 dark:hover:border-white">Service</a>
        <a href="#our-work" className="sm:hover:border-b-2 sm:border-text-gray-700 dark:hover:border-white">Our Work</a>
        <a href="#testimonial" className="sm:hover:border-b-2 sm:border-text-gray-700 dark:hover:border-white">Testimonial</a>
      </div>

      {/* Right CTA */}
      <div className="flex items-center gap-4">

        <img src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon} className="w-6 h-6 sm:hidden cursor-pointer" onClick={() => setIsMenuOpen(true)} />

        {/* Theme toggle button */}
        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <img src={theme === 'dark' ? assets.sun_icon : assets.moon_icon} alt="Toggle theme" className="w-5 h-5" />
        </button>

        {/* Theme toggle button */}
        {/*<>
        <button>
        {theme === 'dark' ? (
        <img onClick={() => setTheme('light')} src={assets.sun_icon} className="size-8.5 p-1.5 border border-gray-500 rounded-full" alt="" />
        ) : (
        <img onClick={() => setTheme('dark')} src={assets.moon_icon} className="size-8.5 p-1.5 border border-gray-500 rounded-full" alt="" />
        )}
        </button>
        </>*/}


          {/* Mobile Menu Button */}
          {/*<button
            onClick={toggleMenu}
            className="md:hidden flex flex-col gap-1.5 focus:outline-none"
            aria-label="Toggle menu"
          >
            <span
              className={`w-4 h-0.5 bg-gray-900 transition-all ${
                isMenuOpen ? "rotate-45 translate-y-2 w-6" : ""
              }`}
            ></span>
            <span
              className={`w-5 h-0.5 bg-gray-900 transition-all ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-gray-900 transition-all ${
                isMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>*/}

        {/* Contact us button */}
        <a href="#contact-us" className="text-sm sm:text-white bg-primary px-4 py-2 rounded-full flex items-center gap-2 hover:scale-105 transition-transform max-sm:hidden">
         Contact us <img src={assets.arrow_icon} width={14} alt="arrow" />
        </a>
      </div>
    </div>
  )
}

export default Navbar
