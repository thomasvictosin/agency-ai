import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from  './components/Hero.jsx'
import Service from './components/Service.jsx'


const App = () => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    // Check system preference if no saved theme
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDarkMode ? 'dark' : 'light';
  });

  useEffect(() => {
    // Apply dark class to document root when theme is dark
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    // Save theme preference to localStorage
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className='dark:bg-back'>
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero theme={theme} setTheme={setTheme} />
      <Service theme={theme} setTheme={setTheme} />

    </div>
  )
}

export default App
