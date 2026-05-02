import { useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "The most considered haircut I've had in Sweden. The room is quiet, the work is precise. I've stopped looking elsewhere.",
    author: "Anders N.",
    role: "Architect, Stockholm",
  },
  {
    quote:
      "A proper barbershop. Warm towel, straight razor, no small talk if you don't want it. It feels like a small ritual, not a service.",
    author: "Jonas K.",
    role: "Designer, Växjö",
  },
  {
    quote:
      "Booked in on a whim before a wedding. Walked out looking like a better version of myself. Now a monthly appointment.",
    author: "Mikael B.",
    role: "Client since 2021",
  },
  {
    quote:
      "My father went here, and now I do too. They understand the difference between a haircut and your haircut.",
    author: "Oscar L.",
    role: "Second-generation client",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  useEffect(() => {
    const t = setInterval(() => setIndex((v) => (v + 1) % total), 6500);
    return () => clearInterval(t);
  }, [total]);

  const t = testimonials[index];

  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="relative bg-[#1C1C1A] text-[#F9F8F6] py-28 md:py-36"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10 text-center">
        <p className="text-[11px] uppercase tracking-[0.32em] text-[#B08D57] mb-5 reveal">
          04 — In their words
        </p>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] font-medium reveal">
          Regulars,
          <br />
          <span className="italic text-[#DBC7A6]">not customers.</span>
        </h2>

        <div className="mt-16 reveal min-h-[260px] md:min-h-[220px]">
          <div className="flex items-center justify-center gap-1 mb-6">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} size={16} className="fill-[#B08D57] text-[#B08D57]" />
            ))}
          </div>

          <blockquote
            data-testid={`testimonial-quote-${index}`}
            key={index}
            className="font-display text-2xl md:text-3xl leading-snug italic text-white/95 max-w-3xl mx-auto"
            style={{ animation: "fadein 0.7s ease" }}
          >
            “{t.quote}”
          </blockquote>
          <p className="mt-8 text-sm uppercase tracking-[0.28em] text-[#DBC7A6]">
            {t.author}
          </p>
          <p className="mt-1 text-xs text-white/50">{t.role}</p>
        </div>

        <div className="mt-14 flex items-center justify-center gap-6 reveal">
          <button
            data-testid="testimonials-prev"
            onClick={() => setIndex((v) => (v - 1 + total) % total)}
            aria-label="Previous testimonial"
            className="p-3 border border-white/20 hover:border-[#B08D57] hover:text-[#B08D57] transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                data-testid={`testimonials-dot-${i}`}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-[2px] w-8 transition-all ${
                  i === index ? "bg-[#B08D57]" : "bg-white/20"
                }`}
              />
            ))}
          </div>
          <button
            data-testid="testimonials-next"
            onClick={() => setIndex((v) => (v + 1) % total)}
            aria-label="Next testimonial"
            className="p-3 border border-white/20 hover:border-[#B08D57] hover:text-[#B08D57] transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
