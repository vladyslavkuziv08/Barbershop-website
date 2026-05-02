const items = [
  "Precision Haircuts",
  "Hot Towel Shaves",
  "Beard Sculpting",
  "Nordic Craft Since 1998",
  "Växjö, Sweden",
  "Master Barbers",
];

export default function Marquee() {
  const loop = [...items, ...items, ...items];
  return (
    <section
      data-testid="marquee-section"
      className="relative bg-[#1C1C1A] text-[#F9F8F6] py-5 border-y border-[#333] overflow-hidden"
      aria-hidden="true"
    >
      <div className="flex marquee-track whitespace-nowrap">
        {loop.map((t, i) => (
          <div key={i} className="flex items-center gap-8 pr-8">
            <span className="font-display italic text-lg md:text-2xl text-[#DBC7A6]">
              {t}
            </span>
            <span className="text-[#B08D57]">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
