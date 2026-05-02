const images = [
  {
    src: "https://images.pexels.com/photos/18301169/pexels-photo-18301169.jpeg?auto=compress&cs=tinysrgb&w=900",
    srcSm: "https://images.pexels.com/photos/18301169/pexels-photo-18301169.jpeg?auto=compress&cs=tinysrgb&w=500",
    alt: "Close up of a modern men's haircut",
    className: "md:col-span-2 md:row-span-2 aspect-[4/5]",
  },
  {
    src: "https://images.pexels.com/photos/7697200/pexels-photo-7697200.jpeg?auto=compress&cs=tinysrgb&w=900",
    srcSm: "https://images.pexels.com/photos/7697200/pexels-photo-7697200.jpeg?auto=compress&cs=tinysrgb&w=500",
    alt: "Barber tools arranged on a counter",
    className: "md:col-span-2 aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1713217130252-fda457b0e721?auto=format&fit=crop&w=600&q=75",
    srcSm: "https://images.unsplash.com/photo-1713217130252-fda457b0e721?auto=format&fit=crop&w=400&q=70",
    alt: "Men's portrait with tailored haircut",
    className: "md:col-span-1 aspect-[3/4]",
  },
  {
    src: "https://images.pexels.com/photos/34865582/pexels-photo-34865582.jpeg?auto=compress&cs=tinysrgb&w=600",
    srcSm: "https://images.pexels.com/photos/34865582/pexels-photo-34865582.jpeg?auto=compress&cs=tinysrgb&w=400",
    alt: "Vintage barbershop interior",
    className: "md:col-span-1 aspect-[3/4]",
  },
  {
    src: "https://images.pexels.com/photos/5509059/pexels-photo-5509059.jpeg?auto=compress&cs=tinysrgb&w=900",
    srcSm: "https://images.pexels.com/photos/5509059/pexels-photo-5509059.jpeg?auto=compress&cs=tinysrgb&w=500",
    alt: "Electric trimmer in use close up",
    className: "md:col-span-2 aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1765501789295-cc0f92e734bc?auto=format&fit=crop&w=900&q=75",
    srcSm: "https://images.unsplash.com/photo-1765501789295-cc0f92e734bc?auto=format&fit=crop&w=500&q=70",
    alt: "Silver double edge safety razor on marble",
    className: "md:col-span-2 aspect-[4/3]",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="relative bg-[#F9F8F6] py-24 md:py-36"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mb-14 md:mb-20 reveal">
          <div className="md:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#B08D57] mb-5">
              03 — The atmosphere
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] font-medium">
              Inside the
              <br />
              <span className="italic text-[#5A5A55]">chairside.</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="text-base text-[#5A5A55] leading-relaxed">
              Quiet rooms, warm lamps and measured tools. A few frames from
              ordinary afternoons at the shop.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {images.map((img, i) => (
            <div
              key={i}
              data-testid={`gallery-item-${i}`}
              className={`gallery-item relative overflow-hidden bg-[#E5E1D8] ${img.className}`}
            >
              <img
                src={img.src}
                srcSet={`${img.srcSm} 500w, ${img.src} 900w`}
                sizes="(max-width: 768px) 50vw, 25vw"
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
