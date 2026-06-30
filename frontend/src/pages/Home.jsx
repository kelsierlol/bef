import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY, PEDIGREE, STEPS, WHY_POINTS, INDUSTRIES, CATEGORIES, FAQS } from '../data/mock';
import FAQSection from '../components/FAQSection';

export default function Home() {
  return (
    <div className="pt-16">
      {/* HERO */}
      <section className="hero-bg relative overflow-hidden text-white">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-32 md:pt-44 pb-40 md:pb-56 relative">
          <div className="grid md:grid-cols-12 gap-10 relative z-10">
            <div className="md:col-span-7 fade-up">
              <h1 className="font-display font-semibold text-[44px] sm:text-6xl md:text-[80px] leading-[0.98] tracking-[-0.035em] text-white">
                Precision Industrial Components for the Conditions That Destroy Ordinary Ones.
              </h1>
            </div>
            <div className="md:col-span-5 md:pt-3 fade-up" style={{ animationDelay: '120ms' }}>
              <p className="text-[15px] md:text-[16px] leading-[1.6] text-white/75 max-w-md">
                {COMPANY.subtagline}
              </p>
            </div>
          </div>

          <div className="particle-wave absolute inset-x-0 bottom-0 h-[280px] pointer-events-none" aria-hidden />

          <div className="relative z-10 mt-16 md:mt-24 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md md:max-w-lg md:ml-auto fade-up" style={{ animationDelay: '220ms' }}>
            <Link to="/contact" className="cta-card-blue rounded-[3px] px-5 py-5 flex items-center justify-between transition-colors">
              <span className="font-medium">Request a Quote</span>
              <ArrowUpRight size={18} strokeWidth={2} />
            </Link>
            <Link to="/what-we-deal" className="rounded-[3px] px-5 py-5 flex items-center justify-between transition-colors bg-white/10 hover:bg-white/15 border border-white/20 text-white backdrop-blur-sm">
              <span className="font-medium">What We Deal</span>
              <ArrowUpRight size={18} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* PEDIGREE STRIP */}
      <section className="border-y border-black/10 bg-[#f5f5f4]">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-7 flex flex-col md:flex-row items-center gap-6 md:gap-12 overflow-hidden">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a]/60 whitespace-nowrap">Built by engineers from</div>
          <div className="flex-1 overflow-hidden">
            <div className="flex gap-12 marquee-track w-max">
              {[...PEDIGREE, ...PEDIGREE, ...PEDIGREE].map((p, i) => (
                <span key={i} className="font-display font-semibold text-xl md:text-2xl text-[#0a0a0a]/55 whitespace-nowrap">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION HEADING */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-10 pt-28 pb-10 text-center">
        <h2 className="font-display font-semibold text-3xl sm:text-5xl md:text-[64px] leading-[1.02] tracking-[-0.03em] max-w-4xl mx-auto">
          We Don't Just Sell Parts.<br />We Spec Them For The Plant.
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-[15px] text-[#0a0a0a]/70 leading-relaxed">
          A part swapped on price is a future breakdown. We curate brands chosen for field-proven reliability in heat, shock, vibration, contaminants and EMI \u2014 then back the supply with engineer-level support.
        </p>
        <p className="mt-4 max-w-2xl mx-auto text-[15px] text-[#0a0a0a]/55 leading-relaxed">
          The result: continuous casting that doesn't stop on a sensor. Mill stands that hold spec. Lines that ship.
        </p>
      </section>

      {/* STEPS */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 space-y-5">
        {STEPS.map((s, i) => (
          <div key={i} className="relative rounded-[6px] overflow-hidden min-h-[420px] md:min-h-[520px] grain" style={{ backgroundImage: `url(${s.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="absolute inset-0 step-overlay" />
            <div className="relative z-10 h-full p-8 md:p-14 flex flex-col justify-end text-white min-h-[420px] md:min-h-[520px]">
              <span className="inline-block self-start font-mono text-[10px] uppercase tracking-[0.2em] border border-white/40 px-2.5 py-1 rounded-[2px] mb-6 backdrop-blur-sm bg-white/5">{s.tag}</span>
              <h3 className="font-display font-semibold text-3xl md:text-5xl tracking-[-0.02em] max-w-2xl leading-[1.05]">{s.title}</h3>
              <p className="mt-5 max-w-xl text-white/85 leading-relaxed text-[15px]">{s.body}</p>
              <Link to={s.href} className="mt-7 inline-flex items-center gap-2 bg-white text-[#1a2410] text-sm font-medium px-4 h-10 rounded-[3px] self-start hover:bg-white/90">
                {s.cta} <ArrowUpRight size={15} strokeWidth={2.2} />
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* WHY US */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-10 pt-32 pb-20">
        <h2 className="font-display font-semibold text-3xl sm:text-5xl md:text-[64px] leading-[1.02] tracking-[-0.03em] max-w-4xl">
          Reliability Beats Unit Price
        </h2>
        <p className="mt-5 max-w-2xl text-[15px] text-[#0a0a0a]/65 leading-relaxed">
          In a steel mill or a power plant, an hour of downtime is many times the cost of the part that took the line out. Our shelf is built for that math.
        </p>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-black/10 border border-black/10 rounded-[3px] overflow-hidden">
          {WHY_POINTS.map((w) => (
            <div key={w.n} className="bg-[#ffffff] p-7 lift">
              <div className="font-mono text-[11px] tracking-[0.16em] text-[#3d4f1f]">{w.n}</div>
              <h3 className="mt-6 font-display font-semibold text-xl tracking-tight">{w.title}</h3>
              <p className="mt-3 text-sm text-[#0a0a0a]/65 leading-relaxed">{w.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <Link to="/approach" className="inline-flex items-center gap-2 bg-[#3d4f1f] hover:bg-[#2f3f15] text-white text-sm font-medium px-5 h-11 rounded-[3px]">
            Our Selection Philosophy <ArrowUpRight size={15} strokeWidth={2.2} />
          </Link>
        </div>
      </section>

      {/* CATEGORIES PREVIEW */}
      <section className="bg-[#1a2410] text-white">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display font-semibold text-3xl sm:text-5xl md:text-[64px] leading-[1.02] tracking-[-0.03em]">What We Deal</h2>
            <p className="mt-5 text-white/70 leading-relaxed">Five categories. A small, deliberate shelf. Every brand chosen for a specific failure mode in a specific environment.</p>
          </div>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORIES.map((c) => (
              <Link to={`/what-we-deal/${c.slug}`} key={c.slug} className="group relative rounded-[4px] overflow-hidden border border-white/10 bg-white/5 hover:bg-white/10 lift">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={c.image} alt={c.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-semibold text-xl tracking-tight">{c.title}</h3>
                  <p className="mt-2 text-sm text-white/65 leading-relaxed">{c.short}</p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-mono uppercase tracking-[0.16em] text-white/85 group-hover:text-white">
                    Explore <ArrowUpRight size={13} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-28">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">Where We Supply</div>
        <h2 className="mt-3 font-display font-semibold text-3xl sm:text-5xl md:text-[64px] leading-[1.02] tracking-[-0.03em] max-w-4xl">
          Industries We Serve
        </h2>
        <p className="mt-5 max-w-2xl text-[15px] text-[#0a0a0a]/65 leading-relaxed">
          Steel as the lead vertical, then everything else heavy. Always the failure-critical end of the line.
        </p>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/10 border border-black/10 rounded-[3px] overflow-hidden">
          {INDUSTRIES.map((ind, i) => (
            <div key={ind.name} className="bg-[#ffffff] p-7 lift">
              <div className="font-mono text-[11px] tracking-[0.16em] text-[#3d4f1f]">.0{i + 1}</div>
              <h3 className="mt-6 font-display font-semibold text-xl tracking-tight">{ind.name}</h3>
              <p className="mt-3 text-sm text-[#0a0a0a]/65 leading-relaxed">{ind.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* QUOTE */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-10 pb-28">
        <div className="relative rounded-[6px] overflow-hidden min-h-[360px] grain" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1761414500570-0b835cdcf3c8?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="absolute inset-0 step-overlay" />
          <div className="relative z-10 p-10 md:p-20 text-white max-w-4xl">
            <p className="font-display text-2xl md:text-4xl leading-[1.18] tracking-[-0.02em] font-medium">
              “In the spots where a sensor fails and the line stops, the cheapest part is the most expensive decision a procurement head can make. We were built to fix that.”
            </p>
            <div className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-white/70">— BServotech</div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-[1100px] mx-auto px-5 md:px-10 pb-28">
        <h2 className="font-display font-semibold text-3xl sm:text-5xl md:text-[56px] leading-[1.02] tracking-[-0.03em]">Frequently Asked Questions.</h2>
        <p className="mt-4 text-[15px] text-[#0a0a0a]/65 max-w-xl">Common questions from plant managers, procurement heads and maintenance leads.</p>
        <div className="mt-10">
          <FAQSection items={FAQS} />
        </div>
        <div className="mt-10">
          <Link to="/contact" className="inline-flex items-center gap-2 bg-[#3d4f1f] hover:bg-[#2f3f15] text-white text-sm font-medium px-5 h-11 rounded-[3px]">
            Talk to an Engineer <ArrowUpRight size={15} strokeWidth={2.2} />
          </Link>
        </div>
      </section>
    </div>
  );
}
