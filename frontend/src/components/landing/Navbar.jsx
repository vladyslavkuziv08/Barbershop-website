import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      data-testid="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#F9F8F6]/90 backdrop-blur-md border-b border-[#E5E1D8] text-[#1C1C1A]"
          : "bg-transparent text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <button
          data-testid="navbar-brand"
          onClick={() => go("#top")}
          className="flex items-center gap-3 group"
        >
          <span className={`font-display text-lg md:text-xl tracking-tight ${scrolled ? "text-[#1C1C1A]" : "text-white"}`}>
            Lindqvist <span className="text-[#B08D57]">&</span> Söner
          </span>
        </button>

        <div className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <button
              key={l.href}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              onClick={() => go(l.href)}
              className={`text-xs uppercase tracking-[0.22em] font-medium transition-colors ${
                scrolled ? "text-[#1C1C1A]/70 hover:text-[#B08D57]" : "text-white/80 hover:text-white"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden lg:block">
          <button
            data-testid="nav-cta-book"
            onClick={() => go("#booking")}
            className="btn-gold bg-[#B08D57] text-white px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#9C7A4A] transition-colors"
          >
            Book Appointment
          </button>
        </div>

        <button
          data-testid="mobile-menu-toggle"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          data-testid="mobile-menu"
          className="lg:hidden bg-[#F9F8F6] text-[#1C1C1A] border-t border-[#E5E1D8]"
        >
          <div className="px-6 py-8 flex flex-col gap-6">
            {links.map((l) => (
              <button
                key={l.href}
                data-testid={`mobile-nav-link-${l.label.toLowerCase()}`}
                onClick={() => go(l.href)}
                className="text-left text-sm uppercase tracking-[0.2em] font-medium"
              >
                {l.label}
              </button>
            ))}
            <button
              data-testid="mobile-nav-cta-book"
              onClick={() => go("#booking")}
              className="btn-gold bg-[#B08D57] text-white px-6 py-4 text-xs uppercase tracking-[0.2em] font-semibold text-center"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
