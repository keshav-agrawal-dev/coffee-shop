import { useEffect, useRef, useState } from 'react'

import navLinks from './data/navLinks'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Menu from './components/Menu'
import Contact from './components/Contact'
import About from './components/About'
import HeroSection from './components/HeroSection'

export default function App() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('click', handleClick)
    }
  }, [])

  return (
    <div>
      {/* Header */}
      <header className="bg-[#3b141c] z-10 fixed top-0 w-full">
        <div className="flex justify-between items-center px-5 py-3 max-w-325 mx-auto">
          <a href="#">
            <h1 className="text-white text-[2rem] font-semibold">Coffee</h1>
          </a>
          <nav ref={menuRef}>
            <p
              className="text-white text-[20px] cursor-pointer md:hidden"
              onClick={() => setOpen(true)}
            >
              <i className="fa-solid fa-bars"></i>
            </p>
            <ul
              className={`absolute top-18 flex w-[80%] bg-white p-5 items-center gap-5 flex-col transition-all duration-200 ease-in md:gap-2.5 md:bg-transparent md:text-white md:flex-row md:static md:p-0 md:translate-none ${open ? 'right-1/2 translate-x-[50%]' : '-right-full'}`}
            >
              <li
                className="text-[20px] cursor-pointer self-end md:hidden"
                onClick={() => setOpen(false)}
              >
                <i className="fas fa-times"></i>
              </li>

              {navLinks.map((item, index) => (
                <li key={index} onClick={() => setOpen(false)}>
                  <a
                    href={item.link}
                    className="px-4.5 py-2 text-[18px] rounded-[30px] transition-colors duration-200 ease-in hover:bg-[#f3961c] hover:text-[#3b141c] md:text-[14px]"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection />

      {/* About Section */}
      <About />

      {/* Menu Section */}
      <Menu />

      {/* Gallery Section */}
      <Gallery />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  )
}
