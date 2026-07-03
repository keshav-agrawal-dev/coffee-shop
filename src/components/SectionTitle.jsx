export default function SectionTitle({ title }) {
  return (
    <h2 className="uppercase text-center text-[32px] font-bold py-12.5 after:content-[''] after:w-20 after:h-1.25 after:block after:mt-2.5 after:mx-auto after:bg-[#f3961c] after:rounded-lg">
      {title}
    </h2>
  )
}
