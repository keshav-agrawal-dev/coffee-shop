import menuItems from '../data/menuItems'
import SectionTitle from './SectionTitle'

export default function Menu() {
  return (
    <section id="our-menu" className="text-white bg-[#252525] pt-12.5 pb-25">
      <SectionTitle title="Our Menu" />

      <div className="px-5 max-w-325 mx-auto">
        <ul className="flex flex-wrap justify-center gap-23">
          {menuItems.map((item, index) => (
            <li
              key={index}
              className="flex text-center flex-col items-center justify-between max-w-62.5"
            >
              <img
                className="w-[80%] aspect-square object-contain"
                src={item.image}
                alt={`Menu ${index + 1}`}
              />
              <div>
                <h3 className="my-3 text-[24px] font-semibold">{item.title}</h3>
                <p className="text-[17.92px]">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
