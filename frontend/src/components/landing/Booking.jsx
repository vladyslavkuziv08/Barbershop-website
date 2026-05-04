import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { format } from "date-fns";
import { Calendar as CalendarIcon, ArrowRight, Check } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SERVICES = [
  "Haircut — £35",
  "Beard Trim — £20",
  "Full Grooming — £60",
  "Hot Towel Shave — £30",
  "Hair & Beard — £50",
  "Young Gentlemen — £25",
];

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    barberId: "",
    notes: "",
  });
  const [date, setDate] = useState(null);
  const [barbers, setBarbers] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    let cancelled = false;
    axios
      .get(`${API}/barbers`)
      .then((r) => { if (!cancelled) setBarbers(r.data); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const handler = (e) => {
      const id = e.detail?.barberId;
      if (id) set("barberId", id);
    };
    window.addEventListener("preselect-barber", handler);
    return () => window.removeEventListener("preselect-barber", handler);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service || !form.barberId || !date) {
      toast.error("Please complete every field to send your request.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/bookings`, {
        name: form.name,
        phone: form.phone,
        service: form.service,
        barber_id: form.barberId,
        date: format(date, "yyyy-MM-dd"),
        time: "",
        notes: form.notes,
      });
      setSuccess(true);
      toast.success("Your request has been sent. We'll be in touch shortly.");
      setForm({ name: "", phone: "", service: "", barberId: "", notes: "" });
      setDate(null);
    } catch (err) {
      const msg = err?.response?.data?.detail || "Something went wrong. Please try again or call us directly.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="booking"
      data-testid="booking-section"
      className="relative bg-[#F2EFE9] py-24 md:py-36"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column copy */}
          <div className="lg:col-span-5 reveal">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#B08D57] mb-5">
              06 — Reservations
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] font-medium">
              Book your
              <br />
              <span className="italic text-[#5A5A55]">chair.</span>
            </h2>
            <p className="mt-8 text-[#5A5A55] text-base md:text-lg leading-relaxed">
              Choose your barber and a preferred date. We'll call you back to
              confirm the exact time of your appointment.
            </p>

            <div className="mt-10 space-y-5 border-t border-[#E5E1D8] pt-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#5A5A55]">Phone</p>
                <p className="font-display text-2xl mt-1" data-testid="booking-phone">+46 470 123 456</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#5A5A55]">Hours</p>
                <p className="text-sm mt-1 leading-relaxed">
                  Tue — Fri · 09:00 — 19:00<br />
                  Saturday · 09:00 — 16:00<br />
                  Sunday & Monday · Closed
                </p>
              </div>
            </div>
          </div>

          {/* Right column form */}
          <div className="lg:col-span-7 lg:col-start-6 reveal">
            <div className="bg-[#F9F8F6] border border-[#E5E1D8] p-8 md:p-12">
              {success ? (
                <div
                  data-testid="booking-success"
                  className="min-h-[480px] flex flex-col items-center justify-center text-center gap-6"
                >
                  <div className="w-14 h-14 rounded-full bg-[#B08D57] text-white flex items-center justify-center">
                    <Check size={22} />
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl">Request received.</h3>
                  <p className="text-[#5A5A55] max-w-md">
                    Thank you. A member of our team will contact you shortly to
                    confirm your appointment time.
                  </p>
                  <button
                    data-testid="booking-new"
                    onClick={() => setSuccess(false)}
                    className="mt-2 text-xs uppercase tracking-[0.24em] border-b border-[#B08D57] text-[#B08D57] pb-1 hover:text-[#9C7A4A]"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-8" data-testid="booking-form">
                  {/* Barber picker */}
                  <div>
                    <Label className="text-[10px] uppercase tracking-[0.28em] text-[#5A5A55]">
                      Your barber
                    </Label>
                    <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
                      {barbers.map((b) => {
                        const active = form.barberId === b.id;
                        return (
                          <button
                            type="button"
                            key={b.id}
                            data-testid={`booking-barber-${b.id}`}
                            onClick={() => set("barberId", b.id)}
                            className={`group text-left border transition-all ${
                              active
                                ? "border-[#B08D57] bg-[#B08D57]/5"
                                : "border-[#E5E1D8] hover:border-[#B08D57]/60"
                            }`}
                          >
                            <div className="aspect-square overflow-hidden bg-[#E5E1D8]">
                              <img
                                src={b.image}
                                alt={b.name}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="p-3">
                              <p className={`font-display text-base leading-tight ${active ? "text-[#B08D57]" : ""}`}>
                                {b.name.split(" ")[0]}
                              </p>
                              <p className="text-[10px] uppercase tracking-[0.2em] text-[#5A5A55] mt-1 line-clamp-1">
                                {b.role.split("·")[0].trim()}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <Label className="text-[10px] uppercase tracking-[0.28em] text-[#5A5A55]">
                        Full name
                      </Label>
                      <input
                        data-testid="booking-input-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        placeholder="Erik Andersson"
                        className="mt-2 w-full bg-transparent border-0 border-b border-[#1C1C1A]/20 rounded-none px-0 py-3 focus:border-[#B08D57] focus:outline-none placeholder:text-[#1C1C1A]/30 transition-colors"
                      />
                    </div>
                    <div>
                      <Label className="text-[10px] uppercase tracking-[0.28em] text-[#5A5A55]">
                        Phone
                      </Label>
                      <input
                        data-testid="booking-input-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        placeholder="+46 70 123 45 67"
                        className="mt-2 w-full bg-transparent border-0 border-b border-[#1C1C1A]/20 rounded-none px-0 py-3 focus:border-[#B08D57] focus:outline-none placeholder:text-[#1C1C1A]/30 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-[10px] uppercase tracking-[0.28em] text-[#5A5A55]">
                      Service
                    </Label>
                    <Select value={form.service} onValueChange={(v) => set("service", v)}>
                      <SelectTrigger
                        data-testid="booking-select-service"
                        className="mt-2 w-full bg-transparent border-0 border-b border-[#1C1C1A]/20 rounded-none px-0 py-3 h-auto focus:ring-0 focus:border-[#B08D57] text-left"
                      >
                        <SelectValue placeholder="Choose a service" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-[#E5E1D8]">
                        {SERVICES.map((s) => (
                          <SelectItem key={s} value={s} data-testid={`booking-service-option-${s}`}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-[10px] uppercase tracking-[0.28em] text-[#5A5A55]">
                      Preferred date
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          data-testid="booking-date-trigger"
                          className="mt-2 w-full flex items-center justify-between bg-transparent border-0 border-b border-[#1C1C1A]/20 rounded-none px-0 py-3 text-left hover:border-[#B08D57] transition-colors"
                        >
                          <span className={date ? "text-[#1C1C1A]" : "text-[#1C1C1A]/30"}>
                            {date ? format(date, "EEEE, d MMM yyyy") : "Select a date"}
                          </span>
                          <CalendarIcon size={16} className="text-[#B08D57]" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 rounded-none border-[#E5E1D8]" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <Label className="text-[10px] uppercase tracking-[0.28em] text-[#5A5A55]">
                      Notes <span className="text-[#1C1C1A]/40 normal-case tracking-normal">(optional)</span>
                    </Label>
                    <textarea
                      data-testid="booking-input-notes"
                      value={form.notes}
                      onChange={(e) => set("notes", e.target.value)}
                      rows={2}
                      placeholder="Preferred time of day, style inspiration, allergies..."
                      className="mt-2 w-full bg-transparent border-0 border-b border-[#1C1C1A]/20 rounded-none px-0 py-3 focus:border-[#B08D57] focus:outline-none placeholder:text-[#1C1C1A]/30 resize-none transition-colors"
                    />
                  </div>

                  <div className="space-y-5">
                    <button
                      type="submit"
                      disabled={submitting}
                      data-testid="booking-submit"
                      className="btn-gold w-full md:w-auto inline-flex items-center justify-center gap-3 bg-[#B08D57] text-white px-10 py-4 text-xs uppercase tracking-[0.24em] font-semibold hover:bg-[#9C7A4A] disabled:opacity-60 transition-colors"
                    >
                      {submitting ? "Sending..." : "Send Booking Request"}
                      {!submitting && <ArrowRight size={16} />}
                    </button>
                    <p
                      data-testid="booking-helper"
                      className="text-xs text-[#5A5A55] italic"
                    >
                      We will contact you to confirm your appointment time.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
