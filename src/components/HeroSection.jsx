import heroImage from '../assets/coffee-hero-section.png'

export default function HeroSection() {
  return (
    <section className="min-h-[calc(100vh-68px)] mt-17 bg-[#3b141c] p-5 text-white flex justify-center items-center">
      <div className="flex flex-col-reverse items-center justify-between max-w-325 mx-auto md:flex-row">
        <div className="flex justify-center items-center flex-col md:block">
          <h2 className="font-pacifico text-[36.8px] text-[#f3961c] font-bold">
            Best Coffee
          </h2>
          <h3 className="text-[32px] font-semibold mt-2 text-center md:text-left md:max-w-[70%]">
            Make your day great with our special coffee!
          </h3>
          <p className="text-[17.92px] mt-6 mb-10 text-center md:text-left md:max-w-[70%]">
            Welcome to our coffee paradise, where every bean tells a story and
            every cup sparks joy.
          </p>
          <div className="flex gap-5.75 w-full">
            <button className="flex-1 text-[17.92px] cursor-pointer px-6.5 py-2.5 bg-[#f3961c] text-[#3b141c] font-medium rounded-[30px] border-2 border-transparent transition-all duration-200 ease-in hover:bg-transparent hover:text-white hover:border-white md:flex-none">
              Order Now
            </button>
            <button className="flex-1 text-[17.92px] text-white border-2 border-white rounded-[30px] cursor-pointer px-6.5 py-2.5 transition-all duration-200 ease-in hover:bg-[#f3961c] hover:text-[#3b141c] hover:border-transparent md:flex-none">
              Contact Us
            </button>
          </div>
        </div>
        <div className="max-w-125">
          <img src={heroImage} className="w-full" alt="Coffee Image" />
        </div>
      </div>
    </section>
  )
}
