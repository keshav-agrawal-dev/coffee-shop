import React from 'react'
import SectionTitle from './SectionTitle'

export default function Contact() {
  return (
    <section id="contact-us" className="bg-[#faf4f5] pt-12.5 pb-25">
      <SectionTitle title="Contact Us" />
      <div className="flex flex-col-reverse gap-12 items-center justify-between px-5 max-w-325 mx-auto md:flex-row">
        <ul className="flex flex-col gap-5">
          <li className="flex items-center gap-5">
            <i className="fa-solid fa-location-crosshairs"></i> 123 Campsite
            Avenue, Wilderness, CA 98765
          </li>
          <li className="flex items-center gap-5">
            <i className="fa-regular fa-envelope"></i>{' '}
            info@coffeeshopwebsite.com
          </li>
          <li className="flex items-center gap-5">
            <i className="fa-solid fa-phone"></i> (123) 456-78909
          </li>
          <li className="flex items-center gap-5">
            <i className="fa-regular fa-clock"></i> Monday - Friday: 9:00 AM -
            5:00 PM
          </li>
          <li className="flex items-center gap-5">
            <i className="fa-regular fa-clock"></i> Saturday: 10:00 AM - 3:00 PM
          </li>
          <li className="flex items-center gap-5">
            <i className="fa-regular fa-clock"></i> Sunday: Closed
          </li>
          <li className="flex items-center gap-5">
            <i className="fa-solid fa-globe"></i> www.coffeeshop.com
          </li>
        </ul>

        <form action="#" className="md:max-w-[50%]">
          <input
            className="w-full h-12.5 px-3 mb-4 rounded-lg bg-white outline-none border border-[#ccc] text-[14.4px] focus:border-[#F3961C]"
            placeholder="Your name"
            required
            type="text"
          />
          <input
            className="w-full h-12.5 px-3 mb-4 rounded-lg bg-white outline-none border border-[#ccc] text-[14.4px] focus:border-[#F3961C]"
            placeholder="Your email"
            required
            type="email"
          />
          <textarea
            className="w-full h-25 p-3 resize-y mb-4 rounded-lg bg-white outline-none border border-[#ccc] text-[14.4px] focus:border-[#F3961C]"
            placeholder="Your message"
            required
          ></textarea>
          <button
            type="submit"
            className="py-2.5 px-7 outline-none mt-2.5 border border-[#3b141c] rounded-[30px] bg-[#3b141c] text-[17.92px] text-white font-medium transition-all duration-200 ease-in cursor-pointer hover:bg-transparent hover:text-[#3b141c]"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  )
}
