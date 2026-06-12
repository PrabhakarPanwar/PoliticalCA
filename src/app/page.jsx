import { Steps } from "@/assets/label";
import { SERVICES } from "@/assets/services";

export default function HomePage() {
  return (
    <div>
      <section className="min-h-screen pt-16 flex items-center relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center z-10">
          {/* Left copy */}
          <div className="text-center">
            <span className="inline-block text-xs font-bold tracking-widest text-[#F59E0B] uppercase mb-4">
              Meta Advertising Agency
            </span>
            <h1 className="text-5xl md:text-6xl font-black leading-[1.05] tracking-tight mb-6">
              Win Votes.
              <br />
              <span className="text-[#2563EB]">Win Markets.</span>
              <br />
              Win on Meta.
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-md">
              We run precision Meta ad campaigns for political leaders and
              ambitious businesses. Data-first strategy, creative that converts,
              and results you can measure.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="bg-[#2563EB] hover:bg-blue-500 text-white font-semibold px-6 py-3 mx-auto rounded-lg transition-colors"
              >
                Start Your Campaign
              </a>
              {/* <a
                href="#results"
                className="border border-white/20 hover:border-white/50 text-white/80 hover:text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                See Results →
              </a> */}
            </div>
          </div>

          {/* Right — fake Meta Ad Card (signature element) */}
          <div className="relative flex justify-center">
            <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden text-gray-900">
              {/* FB top bar */}
              <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b border-gray-100">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-black text-sm">
                  CA
                </div>
                <div>
                  <p className="text-sm font-semibold leading-none">
                    PoliticalCA Client
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Sponsored · <span className="text-blue-500">🌐</span>
                  </p>
                </div>
                <span className="ml-auto text-gray-400 text-lg">···</span>
              </div>
              {/* Ad body */}
              <div className="px-4 py-3">
                <p className="text-sm text-gray-700 leading-snug">
                  <strong>Your vote matters.</strong> Join 50,000 citizens
                  supporting better infrastructure for our city. Learn how we'll
                  deliver real change.
                </p>
              </div>
              {/* Ad image placeholder */}
              <div className="h-44 bg-gradient-to-br from-blue-600 to-blue-800 flex flex-col items-center justify-center gap-2">
                <span className="text-4xl">🏛️</span>
                <p className="text-white font-black text-lg">
                  Vote for Progress
                </p>
                <p className="text-white/70 text-xs">
                  Campaign · City Elections
                </p>
              </div>
              {/* CTA row */}
              <div className="px-4 py-3 flex items-center justify-between bg-gray-50 border-t border-gray-100">
                <div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wide">
                    votecampaign.in
                  </p>
                  <p className="text-sm font-bold text-gray-800">
                    Join the Movement
                  </p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg">
                  Learn More
                </button>
              </div>
              {/* Reactions */}
              <div className="px-4 py-2 flex items-center justify-between text-xs text-gray-400 border-t border-gray-100">
                <span>👍❤️ 1.4K reactions</span>
                <span>312 shares</span>
              </div>
            </div>

            {/* floating badge */}
            <div className="absolute -top-4 -right-4 bg-[#F59E0B] text-[#0A0F1E] text-xs font-black px-3 py-1.5 rounded-full shadow-lg rotate-4">
              LIVE AD PREVIEW
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}

      {/* <section className="border-y border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.value} className="text-center">
              <p className="text-4xl font-black text-[#F59E0B]">{s.value}</p>
              <p className="text-sm text-white/50 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section> */}

      {/* ── SERVICES ── */}
      <section id="services" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <span className="text-xs font-bold tracking-widest text-[#F59E0B] uppercase">
            What We Do
          </span>
          <h2 className="text-4xl font-black mt-2 mb-12">
            Built for people who need{" "}
            <span className="text-[#2563EB]">real results</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/40 rounded-2xl p-6 transition-all group"
              >
                <span className="text-3xl">{s.icon}</span>
                <h3 className="text-lg font-bold mt-4 mb-2 group-hover:text-[#F59E0B] transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}

      <section
        id="results"
        className="py-24 bg-white/[0.03] border-y border-white/10"
      >
        <div className="max-w-6xl mx-auto px-6">
          <span className="text-xs font-bold tracking-widest text-[#F59E0B] uppercase">
            Our Process
          </span>
          <h2 className="text-4xl font-black mt-2 mb-14">
            From brief to results{" "}
            <span className="text-[#2563EB]">in 7 days</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {Steps.map((item) => (
              <div key={item.step} className="relative pl-16">
                <span className="absolute left-0 top-0 text-5xl font-black text-white/10 leading-none select-none">
                  {item.step}
                </span>
                <h3 className="text-xl font-bold mb-2 pt-3">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      {/* <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <span className="text-xs font-bold tracking-widest text-[#F59E0B] uppercase">
            Client Stories
          </span>
          <h2 className="text-4xl font-black mt-2 mb-12">
            They ran. They grew. <span className="text-[#2563EB]">They won.</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-white/5 border border-white/10 rounded-2xl p-7 flex flex-col gap-4"
              >
                <p className="text-white/70 text-sm leading-relaxed italic">"{t.quote}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-9 h-9 rounded-full bg-[#2563EB] flex items-center justify-center text-xs font-black">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-white/40">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* ── BANNER ── */}
      <section id="contact" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="relative bg-gradient-to-br from-[#2563EB] to-blue-800 rounded-3xl px-10 py-16 text-center overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <span className="inline-block text-xs font-bold tracking-widest text-blue-200 uppercase mb-3">
              Ready to Launch?
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Your next campaign
              <br />
              starts with one call.
            </h2>
            <p className="text-blue-100/80 max-w-md mx-auto mb-8 text-base">
              Whether you're contesting an election or scaling a business —
              we'll build a Meta strategy around your exact goals.
            </p>
            <a
              href="mailto:hello@politicalca.in"
              className="inline-block bg-[#F59E0B] hover:bg-amber-400 text-[#0A0F1E] font-black px-8 py-4 rounded-xl text-lg transition-colors shadow-lg"
            >
              Book a Free Strategy Call
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
    </div>
  );
}
