import galleryImages from '../data/galleryImages'
import SectionTitle from './SectionTitle'

export default function Gallery() {
  return (
    <section id="gallery" className="pt-12.5 pb-25">
      <SectionTitle title="Gallery" />

      <div className="px-5 max-w-325 mx-auto">
        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item, index) => (
            <li key={index} className="overflow-hidden rounded-lg aspect-5/3">
              <img
                className="w-full h-full cursor-zoom-in transition-all duration-200 ease-in-out hover:scale-[1.1]"
                src={item}
                alt={`Gallery ${index + 1}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
