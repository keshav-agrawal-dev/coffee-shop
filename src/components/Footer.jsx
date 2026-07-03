import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-[#252525]">
      <div className="flex flex-col gap-5 items-center justify-between px-5 py-5 max-w-325 mx-auto md:flex-row">
        <p className="text-white transition-all duration-200 ease-in">
          &copy; 2026 Coffee Shop. All rights reserved.
        </p>
        <div className="flex justify-center gap-6.25">
          <a
            href="#"
            className="text-white transition-all duration-200 ease-in text-[20px] hover:text-[#f3961c]"
          >
            <i className="fa-brands fa-facebook"></i>
          </a>
          <a
            href="#"
            className="text-white transition-all duration-200 ease-in text-[20px] hover:text-[#f3961c]"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>
          <a
            href="#"
            className="text-white transition-all duration-200 ease-in text-[20px] hover:text-[#f3961c]"
          >
            <i className="fa-brands fa-x-twitter"></i>
          </a>
        </div>
        <p>
          <a
            href="#"
            className="text-white transition-all duration-200 ease-in hover:text-[#F3961C]"
          >
            Privacy policy
          </a>
          <span className="mx-1.25 text-white">&bull;</span>
          <a
            href="#"
            className="text-white transition-all duration-200 ease-in hover:text-[#F3961C]"
          >
            Refund policy
          </a>
        </p>
      </div>
    </footer>
  )
}
