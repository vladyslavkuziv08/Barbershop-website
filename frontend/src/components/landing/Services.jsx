const services = [
  { name: "Haircut", price: "£35", duration: "45 min",
    desc: "Tailored consultation, precision cut, wash and finishing style." },
  { name: "Beard Trim", price: "£20", duration: "25 min",
    desc: "Shaping, line-up and conditioning with warm oils." },
  { name: "Full Grooming", price: "£60", duration: "75 min",
    desc: "Signature haircut paired with a classic hot towel shave." },
  { name: "Hot Towel Shave", price: "£30", duration: "40 min",
    desc: "Traditional straight razor shave with warm towels and balms." },
  { name: "Hair & Beard", price: "£50", duration: "60 min",
    desc: "Haircut combined with beard sculpting and detailing." },
  { name: "Young Gentlemen", price: "£25", duration: "30 min",
    desc: "Relaxed and attentive cut for boys aged twelve and under." },
];

export default function Services() {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative bg-[#F9F8F6] py-24 md:py-36"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-end reveal">
          <div className="md:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#B08D57] mb-5">
              01 — The craft
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] font-medium">
              Services,
              <br />
              <span className="italic text-[#5A5A55]">unhurried.</span>
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-base md:text-lg text-[#5A5A55] leading-relaxed">
              Every appointment begins with a consultation and a single espresso.
              Each service is delivered with the tools and patience the work
              deserves — nothing more, nothing less.
            </p>
          </div>
        </div>

        <div className="mt-16 md:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-x-16">
          {services.map((s, i) => (
            <div
              key={s.name}
              data-testid={`service-item-${s.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
              className="reveal group border-b border-[#E5E1D8] py-8 flex items-start justify-between gap-8 hover:border-[#B08D57] transition-colors"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex-1">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-sm text-[#B08D57] tracking-widest">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight group-hover:text-[#B08D57] transition-colors">
                    {s.name}
                  </h3>
                </div>
                <p className="mt-3 text-sm md:text-base text-[#5A5A55] max-w-md leading-relaxed">
                  {s.desc}
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.28em] text-[#5A5A55]/70">
                  {s.duration}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-display text-3xl md:text-4xl font-medium">{s.price}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center reveal">
          <button
            data-testid="services-cta-book"
            onClick={() => document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-gold bg-[#1C1C1A] text-white px-10 py-4 text-xs uppercase tracking-[0.24em] font-semibold hover:bg-[#B08D57] transition-colors"
          >
            Reserve your chair
          </button>
        </div>
      </div>
    </section>
  );
}
