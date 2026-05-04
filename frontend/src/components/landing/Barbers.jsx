import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowRight } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const OFF_DAY_LABELS = { 0: "Mon", 1: "Tue", 2: "Wed", 3: "Thu", 4: "Fri", 5: "Sat", 6: "Sun" };

export default function Barbers() {
  const [barbers, setBarbers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    axios
      .get(`${API}/barbers`)
      .then((r) => { if (!cancelled) setBarbers(r.data); })
      .catch(() => { if (!cancelled) setBarbers([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const bookWith = (barberId) => {
    window.dispatchEvent(new CustomEvent("preselect-barber", { detail: { barberId } }));
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="barbers"
      data-testid="barbers-section"
      className="relative bg-[#F9F8F6] py-24 md:py-36 border-t border-[#E5E1D8]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-end reveal">
          <div className="md:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#B08D57] mb-5">
              05 — The chairs
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] font-medium">
              Choose your
              <br />
              <span className="italic text-[#5A5A55]">barber.</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="text-base text-[#5A5A55] leading-relaxed">
              Four master barbers, four quiet hands. Book directly with the
              chair you trust — each keeps their own calendar.
            </p>
          </div>
        </div>

        <div className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {loading &&
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-[#F2EFE9] animate-pulse" />
            ))}
          {!loading && barbers.map((b, i) => (
            <article
              key={b.id}
              data-testid={`barber-card-${b.id}`}
              className="group reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="relative overflow-hidden aspect-[3/4] bg-[#E5E1D8]">
                <img
                  src={b.image}
                  alt={`Portrait of ${b.name}, ${b.role}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  style={{ willChange: "transform" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <p className="font-display text-2xl leading-tight">{b.name}</p>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#DBC7A6] mt-1">
                    {b.role}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-4">
                <p className="text-sm text-[#5A5A55] leading-relaxed min-h-[60px]">
                  {b.bio}
                </p>
                <div className="flex items-center justify-between gap-3 border-t border-[#E5E1D8] pt-4">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#5A5A55]/70">
                    {(b.off_weekdays || []).length > 0 ? (
                      <>Off · {(b.off_weekdays || []).map((d) => OFF_DAY_LABELS[d]).join(" / ")}</>
                    ) : (
                      <>Available all week</>
                    )}
                  </div>
                  <button
                    data-testid={`barber-book-${b.id}`}
                    onClick={() => bookWith(b.id)}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#1C1C1A] hover:text-[#B08D57] transition-colors"
                  >
                    Book
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
