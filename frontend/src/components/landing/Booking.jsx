import { useState } from "react";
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

const TIMES = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00",
];

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    time: "",
    notes: "",
  });
  const [date, setDate] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service || !date || !form.time) {
      toast.error("Please complete every field to secure your chair.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/bookings`, {
        name: form.name,
        phone: form.phone,
        service: form.service,
        date: format(date, "yyyy-MM-dd"),
        time: form.time,
        notes: form.notes,
      });
      setSuccess(true);
      toast.success("Your appointment request has been sent. We'll confirm by phone shortly.");
      setForm({ name: "", phone: "", service: "", time: "", notes: "" });
      setDate(null);
    } catch (err) {
      toast.error("Something went wrong. Please try again or call us directly.");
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
              05 — Reservations
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] font-medium">
              Book your
              <br />
              <span className="italic text-[#5A5A55]">chair.</span>
            </h2>
            <p className="mt-8 text-[#5A5A55] text-base md:text-lg leading-relaxed">
              Appointments are held for fifteen minutes. Walk-ins welcome when
              chairs are free. For same-day reservations please call us
              directly.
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
                  className="min-h-[440px] flex flex-col items-center justify-center text-center gap-6"
                >
                  <div className="w-14 h-14 rounded-full bg-[#B08D57] text-white flex items-center justify-center">
                    <Check size={22} />
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl">Request received.</h3>
                  <p className="text-[#5A5A55] max-w-md">
                    Thank you. A member of our team will confirm your appointment
                    by phone within the next business hour.
                  </p>
                  <button
                    data-testid="booking-new"
                    onClick={() => setSuccess(false)}
                    className="mt-2 text-xs uppercase tracking-[0.24em] border-b border-[#B08D57] text-[#B08D57] pb-1 hover:text-[#9C7A4A]"
                  >
                    Book another appointment
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-8" data-testid="booking-form">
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <Label className="text-[10px] uppercase tracking-[0.28em] text-[#5A5A55]">
                        Date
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
                        Time
                      </Label>
                      <Select value={form.time} onValueChange={(v) => set("time", v)}>
                        <SelectTrigger
                          data-testid="booking-select-time"
                          className="mt-2 w-full bg-transparent border-0 border-b border-[#1C1C1A]/20 rounded-none px-0 py-3 h-auto focus:ring-0 focus:border-[#B08D57] text-left"
                        >
                          <SelectValue placeholder="Select a time" />
                        </SelectTrigger>
                        <SelectContent className="rounded-none border-[#E5E1D8] max-h-64">
                          {TIMES.map((t) => (
                            <SelectItem key={t} value={t} data-testid={`booking-time-option-${t}`}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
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
                      placeholder="Preferred barber, inspiration, allergies..."
                      className="mt-2 w-full bg-transparent border-0 border-b border-[#1C1C1A]/20 rounded-none px-0 py-3 focus:border-[#B08D57] focus:outline-none placeholder:text-[#1C1C1A]/30 resize-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    data-testid="booking-submit"
                    className="btn-gold w-full md:w-auto inline-flex items-center justify-center gap-3 bg-[#B08D57] text-white px-10 py-4 text-xs uppercase tracking-[0.24em] font-semibold hover:bg-[#9C7A4A] disabled:opacity-60 transition-colors"
                  >
                    {submitting ? "Sending..." : "Confirm Appointment"}
                    {!submitting && <ArrowRight size={16} />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
