import { Instagram, Facebook } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#1C1C1A] text-[#F9F8F6] pt-24 pb-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <p className="font-display text-4xl md:text-5xl leading-[1.05]">
              Lindqvist <span className="text-[#B08D57]">&</span> Söner
            </p>
            <p className="mt-5 text-white/60 max-w-sm leading-relaxed">
              Premium barbershop in Växjö, Sweden. Precision cuts, classic
              shaves and grooming rituals since 1998.
            </p>
          </div>
          <div className="md:col-span-3 md:col-start-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B08D57]">Navigate</p>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {["Services", "About", "Gallery", "Testimonials", "Contact"].map((l) => (
                <li key={l}>
                  <button
                    onClick={() => document.querySelector(`#${l.toLowerCase()}`)?.scrollIntoView({ behavior: "smooth" })}
                    className="hover:text-[#B08D57] transition-colors"
                    data-testid={`footer-link-${l.toLowerCase()}`}
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B08D57]">Visit</p>
            <p className="mt-5 text-sm text-white/70 leading-relaxed">
              Storgatan 12<br />
              352 31 Växjö<br />
              Sweden
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                data-testid="footer-instagram"
                className="p-2 border border-white/15 hover:border-[#B08D57] hover:text-[#B08D57] transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                data-testid="footer-facebook"
                className="p-2 border border-white/15 hover:border-[#B08D57] hover:text-[#B08D57] transition-colors"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-white/40">
          <p>© {year} Lindqvist & Söner. All rights reserved.</p>
          <p className="tracking-[0.22em] uppercase">Cut with intention. Since 1998.</p>
        </div>
      </div>
    </footer>
  );
}
