"use client";
import { CONTACT_METHODS} from "@/assets/label";
import { SERVICES_LIST } from "@/assets/services";
import Image from "next/image";
import { useState } from "react";


export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* ── HERO ── */}
      <section className="min-h-[50vh] pt-16 flex items-center relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 py-20 w-full z-10">
          <span className="inline-block text-xs font-bold tracking-widest text-[#F59E0B] uppercase mb-4">
            Get In Touch
          </span>
          <h1 className="text-5xl md:text-6xl font-black leading-[1.05] tracking-tight mb-6">
            Let's build your
            <br />
            <span className="text-[#2563EB]">next campaign.</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-xl">
            Tell us about your goals — whether it's winning an election or
            scaling revenue. We'll map out a Meta strategy built around your
            exact situation.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-5 gap-12">
          {/* LEFT — Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center flex flex-col items-center gap-4">
                <span className="text-5xl">🎯</span>
                <h2 className="text-2xl font-black">We've got your brief.</h2>
                <p className="text-white/50 max-w-sm">
                  Expect a strategy call invite in your inbox within 4 hours.
                  Check your spam just in case.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm text-white/40 hover:text-white underline underline-offset-4 transition-colors"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold tracking-widest text-white/40 uppercase mb-2">
                      Full Name *
                    </label>
                    <input
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Poititcal CA"
                      className="w-full bg-white/5 border border-white/10 focus:border-blue-500/60 focus:bg-white/8 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-widest text-white/40 uppercase mb-2">
                      Email *
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="capolitical5@gmail.com"
                      className="w-full bg-white/5 border border-white/10 focus:border-blue-500/60 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none transition-colors text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold tracking-widest text-white/40 uppercase mb-2">
                      Phone
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 86798 86554"
                      className="w-full bg-white/5 border border-white/10 focus:border-blue-500/60 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none transition-colors text-sm"
                    />
                  </div>
                  {/* <div>
                    <label className="block text-xs font-bold tracking-widest text-white/40 uppercase mb-2">
                      Monthly Budget
                    </label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 focus:border-blue-500/60 rounded-xl px-4 py-3 text-white outline-none transition-colors text-sm appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#0A0F1E]">
                        Select range
                      </option>
                      <option value="under-50k" className="bg-[#0A0F1E]">
                        Under ₹50,000
                      </option>
                      <option value="50k-2l" className="bg-[#0A0F1E]">
                        ₹50,000 – ₹2,00,000
                      </option>
                      <option value="2l-5l" className="bg-[#0A0F1E]">
                        ₹2,00,000 – ₹5,00,000
                      </option>
                      <option value="5l+" className="bg-[#0A0F1E]">
                        ₹5,00,000+
                      </option>
                    </select>
                  </div> */}
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-widest text-white/40 uppercase mb-2">
                    Service Needed
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES_LIST.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, service: s }))
                        }
                        className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all ${form.service === s
                          ? "bg-[#2563EB] border-blue-500 text-white"
                          : "bg-white/5 border-white/10 text-white/50 hover:border-white/30 hover:text-white/80"
                          }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-widest text-white/40 uppercase mb-2">
                    Tell Us About Your Goal *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="E.g. I'm contesting a municipal election in March and need Meta ads targeting 3 wards in my constituency..."
                    className="w-full bg-white/5 border border-white/10 focus:border-blue-500/60 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none transition-colors text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#2563EB] hover:bg-blue-500 text-white font-black py-4 rounded-xl text-base transition-colors shadow-lg shadow-blue-900/30"
                >
                  Book a Free Strategy Call →
                </button>

                <p className="text-xs text-white/25 text-center">
                  No spam. No obligations. We'll only reach out to discuss your
                  campaign.
                </p>
              </form>
            )}
          </div>

          {/* RIGHT — Contact info + card */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Contact methods */}
            {CONTACT_METHODS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/40 rounded-2xl p-5 flex items-start gap-4 transition-all group"
              >
                <div className="flex gap-6 items-center">
                  <Image src={c.icon} alt={c.label} width={30} height={30} className="rounded-lg" />
                  <div>
                    <p className="text-xs font-bold tracking-widest text-[#F59E0B] uppercase mb-0.5">
                      {c.label}
                    </p>
                    <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                      {c.value}
                    </p>
                    <p className="text-xs text-white/40 mt-0.5">{c.desc}</p>
                  </div>
                </div>
              </a>
            ))}

            {/* Meta Ad preview — same card from homepage */}
            <div className="relative mt-2">
              <div className="md:w-[70%] lg:w-full mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden text-gray-900">
                <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-black text-sm">
                    CA
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-none">
                      PoliticalCA Agency
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Sponsored · <span className="text-blue-500">🌐</span>
                    </p>
                  </div>
                  <span className="ml-auto text-gray-400 text-lg">···</span>
                </div>
                <div className="px-4 py-3">
                  <p className="text-sm text-gray-700 leading-snug">
                    <strong>Ready to dominate Meta?</strong> Our team has
                    managed in ad spend across political and business
                    campaigns.
                  </p>
                </div>
                <div className="h-32 bg-gradient-to-br from-blue-600 to-blue-800 flex flex-col items-center justify-center gap-1">
                  <span className="text-3xl">⚡</span>
                  <p className="text-white font-black text-base">PoliticalCA</p>
                  <p className="text-white/70 text-xs">
                    Meta Ad Agency · India
                  </p>
                </div>
                <div className="px-4 py-3 flex items-center justify-between bg-gray-50 border-t border-gray-100">
                  <div>
                    <p className="text-[11px] text-gray-400 uppercase tracking-wide">
                      politicalCA.in
                    </p>
                    <p className="text-sm font-bold text-gray-800">
                      Get a Free Audit
                    </p>
                  </div>
                  <a href="tel:+918938929065" className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg">
                    Contact Us
                  </a>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 md:right-20 lg:-right-4  bg-[#F59E0B] text-[#0A0F1E] text-xs font-black px-3 py-1.5 rounded-full shadow-lg rotate-3">
                LIVE AD PREVIEW
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BOTTOM BANNER ── */}
      <section className="py-16 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="relative bg-gradient-to-br from-[#2563EB] to-blue-800 rounded-3xl px-10 py-14 text-center overflow-hidden">
            <div className="absolute -top-16 -right-16 w-56 h-56 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <span className="inline-block text-xs font-bold tracking-widest text-blue-200 uppercase mb-3">
              Fast Turnaround
            </span>
            <h2 className="text-3xl md:text-4xl font-black mb-3">
              First ad live in 7 days.
              <br />
              Guaranteed.
            </h2>
            <p className="text-blue-100/80 max-w-md mx-auto mb-7 text-base">
              Brief us today and your campaign goes live this week — no bloated
              onboarding, no waiting.
            </p>
            <a
              href="mailto:hello@politicalCA.in"
              className="inline-block bg-[#F59E0B] hover:bg-amber-400 text-[#0A0F1E] font-black px-8 py-4 rounded-xl text-lg transition-colors shadow-lg"
            >
              Email Us Directly
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
