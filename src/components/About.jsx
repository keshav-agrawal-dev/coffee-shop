import aboutImage from '../assets/about-image.jpg'
import SectionTitle from './SectionTitle'

export default function About() {
  return (
    <section id="about" className="bg-[#faf4f5] py-15">
      <div className="flex flex-col-reverse gap-12.5 items-center justify-between px-5 max-w-325 mx-auto md:flex-row">
        <div className="max-w-100 aspect-square overflow-hidden rounded-[50px] bg-red-700">
          <img src={aboutImage} className="w-full h-full object-cover" alt="About Image" />
        </div>
        <div className="md:max-w-[50%]">
          <SectionTitle title="About Us" />
          <p className="leading-7.5 mb-7.5 text-center text-[17.92px] font-normal">
            At Coffee House in Berndorf, Germany, we pride ourselves on being a
            go-to destination for coffee lovers and conversation seekers alike.
            We're dedicated to providing an exceptional coffee experience in a
            cozy and inviting atmosphere, where guests can relax, unwind, and
            enjoy their time in comfort.
          </p>

          <div className="flex justify-center gap-6.25">
            <a
              href="#"
              className="text-[#3b141c] transition-all duration-200 ease-in text-[24px] hover:text-[#f3961c]"
            >
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a
              href="#"
              className="text-[#3b141c] transition-all duration-200 ease-in text-[24px] hover:text-[#f3961c]"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a
              href="#"
              className="text-[#3b141c] transition-all duration-200 ease-in text-[24px] hover:text-[#f3961c]"
            >
              <i className="fa-brands fa-x-twitter"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
