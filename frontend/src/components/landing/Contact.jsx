import { MapPin, Clock, Phone, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative bg-[#F9F8F6] py-24 md:py-36"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
          <div className="md:col-span-5 reveal">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#B08D57] mb-5">
              06 — Find us
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] font-medium">
              Växjö,
              <br />
              <span className="italic text-[#5A5A55]">Småland.</span>
            </h2>

            <div className="mt-12 space-y-8">
              <div className="flex items-start gap-5" data-testid="contact-address">
                <MapPin size={20} className="text-[#B08D57] shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#5A5A55] mb-1">Address</p>
                  <p className="text-base leading-relaxed">
                    Storgatan 12<br />
                    352 31 Växjö<br />
                    Sweden
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5" data-testid="contact-hours">
                <Clock size={20} className="text-[#B08D57] shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#5A5A55] mb-1">Hours</p>
                  <p className="text-base leading-relaxed">
                    Tue — Fri · 09:00 — 19:00<br />
                    Saturday · 09:00 — 16:00<br />
                    Sunday & Monday · Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5" data-testid="contact-phone">
                <Phone size={20} className="text-[#B08D57] shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#5A5A55] mb-1">Phone</p>
                  <p className="text-base">+46 470 123 456</p>
                </div>
              </div>

              <div className="flex items-start gap-5" data-testid="contact-email">
                <Mail size={20} className="text-[#B08D57] shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#5A5A55] mb-1">Email</p>
                  <p className="text-base">hello@lindqvistsoner.se</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 reveal">
            <div className="relative overflow-hidden border border-[#E5E1D8]">
              <iframe
                data-testid="contact-map"
                title="Lindqvist & Söner on map — Växjö, Sweden"
                src="https://www.google.com/maps?q=V%C3%A4xj%C3%B6%2C+Sweden&output=embed"
                width="100%"
                height="560"
                style={{ border: 0, display: "block", filter: "grayscale(0.3) contrast(1.02)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
