import { ArrowRight, Scissors } from "lucide-react";

const HERO_IMG =
  "https://customer-assets.emergentagent.com/job_e82c245c-4f0a-4b3d-aa21-2a9332ab903c/artifacts/2fxabef6_image.png";

export default function Hero() {
  const go = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      id="top"
      data-testid="hero-section"
      className="relative h-[100svh] w-full overflow-hidden text-white"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Premium dark barbershop interior in Växjö"
          className="w-full h-full object-cover ken-burns"
          loading="eager"
          fetchpriority="high"
          decoding="async"
          data-testid="hero-background-image"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/70" />
      </div>

      {/* Top-left mark */}
      <div className="absolute top-28 left-6 md:left-10 z-10 flex items-center gap-3 text-white/70">
        <Scissors size={14} className="text-[#B08D57]" />
        <span className="text-[10px] md:text-xs uppercase tracking-[0.35em]">
          Est. 1998 — Växjö, Sweden
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-end md:justify-center pb-24 md:pb-0">
        <p
          data-testid="hero-eyebrow"
          className="font-body text-[11px] md:text-xs uppercase tracking-[0.42em] text-[#DBC7A6] mb-6 md:mb-8"
        >
          Nordic craftsmanship · Master Barbers
        </p>
        <h1
          data-testid="hero-headline"
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[8.5rem] leading-[0.95] font-medium max-w-5xl"
        >
          Cut with
          <br />
          <span className="italic font-normal text-[#DBC7A6]">intention.</span>
        </h1>
        <p
          data-testid="hero-subheadline"
          className="mt-8 md:mt-10 max-w-xl text-base md:text-lg text-white/75 leading-relaxed"
        >
          A quiet, tailored barbershop in the heart of Växjö. Precision cuts,
          classic shaves, and grooming rituals refined over three generations.
        </p>

        <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-4">
          <button
            data-testid="hero-cta-book"
            onClick={() => go("#booking")}
            className="btn-gold inline-flex items-center justify-center gap-3 bg-[#B08D57] text-white px-8 py-4 text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#9C7A4A] transition-colors"
          >
            Book Appointment
            <ArrowRight size={16} />
          </button>
          <button
            data-testid="hero-cta-services"
            onClick={() => go("#services")}
            className="inline-flex items-center justify-center gap-3 bg-transparent border border-white/60 text-white px-8 py-4 text-xs uppercase tracking-[0.22em] font-semibold hover:bg-white hover:text-[#1C1C1A] transition-colors"
          >
            View Services
          </button>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-3 text-white/60">
        <span className="text-[10px] uppercase tracking-[0.32em]">Scroll</span>
        <span className="block w-px h-10 bg-white/40" />
      </div>

      {/* Hours corner */}
      <div className="absolute bottom-8 right-6 md:right-10 z-10 hidden md:flex items-center gap-4 text-white/70">
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-[0.32em] text-white/50">Open today</p>
          <p className="text-sm tracking-wider">09:00 — 19:00</p>
        </div>
      </div>
    </header>
  );
}
