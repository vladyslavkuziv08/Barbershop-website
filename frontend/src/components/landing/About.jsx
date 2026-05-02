const ABOUT_IMG =
  "https://images.unsplash.com/photo-1547648946-2b1fd7eab923?auto=format&fit=crop&w=900&q=75";
const ABOUT_IMG_SM =
  "https://images.unsplash.com/photo-1547648946-2b1fd7eab923?auto=format&fit=crop&w=500&q=70";

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative bg-[#F2EFE9] py-24 md:py-36"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
          <div className="md:col-span-6 reveal">
            <div className="relative overflow-hidden">
              <img
                src={ABOUT_IMG}
                srcSet={`${ABOUT_IMG_SM} 500w, ${ABOUT_IMG} 900w`}
                sizes="(max-width: 768px) 100vw, 50vw"
                alt="Master barber carefully detailing a client's hair"
                loading="lazy"
                decoding="async"
                className="w-full h-[520px] md:h-[640px] object-cover"
                data-testid="about-image"
              />
            </div>
          </div>

          <div className="md:col-span-5 md:col-start-8 reveal">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#B08D57] mb-5">
              02 — The house
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] font-medium">
              Three generations.
              <br />
              <span className="italic text-[#5A5A55]">One standard.</span>
            </h2>
            <div className="mt-8 space-y-5 text-[#1C1C1A]/80 text-base md:text-lg leading-relaxed">
              <p>
                Founded in 1998 by Erik Lindqvist on a quiet side street of
                Växjö, our shop was built on a single belief: that a good
                haircut is never rushed.
              </p>
              <p>
                Today, his sons carry on that same ethos — sharpened razors,
                honest conversation, and the patience to do the work properly.
                Every visit is a small return to craft.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#E5E1D8] pt-10">
              <div data-testid="about-stat-years">
                <p className="font-display text-4xl md:text-5xl text-[#1C1C1A]">27</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-[#5A5A55]">
                  Years
                </p>
              </div>
              <div data-testid="about-stat-barbers">
                <p className="font-display text-4xl md:text-5xl text-[#1C1C1A]">6</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-[#5A5A55]">
                  Master barbers
                </p>
              </div>
              <div data-testid="about-stat-reviews">
                <p className="font-display text-4xl md:text-5xl text-[#1C1C1A]">4.9</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-[#5A5A55]">
                  Avg. rating
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
