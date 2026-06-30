import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const PRINCIPLES = [
  { n: '.01', t: 'Reliability & TCO over lowest price', d: 'In a heavy-industry plant, the failure cost of a part is many multiples of the part itself. Every brand on our shelf is selected for that math.' },
  { n: '.02', t: 'OEM-approved, specifiable brands', d: 'We carry brands that are already on the approved-vendor lists at the plants we serve. No fights at procurement, no last-minute spec changes.' },
  { n: '.03', t: 'Harsh-environment proven', d: 'Heat, shock, vibration, contaminants, submersion, EMI \u2014 the conditions where ordinary components quietly fail. Our shelf is for those spots.' },
  { n: '.04', t: 'Domestic stocking', d: 'Core SKUs stocked in India for short-lead-time dispatch. Imported items run on the OEM lead time, with buffer stock on the most critical lines.' },
  { n: '.05', t: 'Engineer-led support', d: 'Application sizing, drawing review, on-site commissioning \u2014 from people who have actually run this equipment, not from a call centre.' },
  { n: '.06', t: 'Long relationships, not single POs', d: 'We stay on the line after delivery. Failure post-mortems, environment changes, line upgrades \u2014 the spec evolves with the plant.' },
];

export default function Approach() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">Our Approach</div>
        <h1 className="mt-4 font-display font-semibold text-4xl sm:text-6xl md:text-[80px] leading-[0.98] tracking-[-0.035em] max-w-5xl">
          A small, deliberate shelf \u2014 and the engineering judgement behind it.
        </h1>
        <p className="mt-7 max-w-2xl text-[16px] text-[#0a0a0a]/70 leading-relaxed">
          We do not sell the cheapest part. We supply components chosen for field-proven reliability and total cost of ownership in environments where a failure is catastrophic. Here is how we think.
        </p>

        <div className="mt-16 grid md:grid-cols-2 gap-px bg-black/10 border border-black/10 rounded-[3px] overflow-hidden">
          {PRINCIPLES.map((p) => (
            <div key={p.n} className="bg-[#ffffff] p-8 md:p-10 lift">
              <div className="font-mono text-[11px] tracking-[0.16em] text-[#3d4f1f]">{p.n}</div>
              <h3 className="mt-5 font-display font-semibold text-xl md:text-2xl tracking-tight">{p.t}</h3>
              <p className="mt-3 text-[15px] text-[#0a0a0a]/70 leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">How we work</div>
          <h2 className="mt-3 font-display font-semibold text-3xl md:text-5xl tracking-[-0.025em] max-w-3xl leading-[1.05]">Source. Stock. Support.</h2>
          <p className="mt-5 max-w-2xl text-[15px] text-[#0a0a0a]/65 leading-relaxed">
            We source from OEMs we have a direct relationship with, stock the failure-critical SKUs domestically, and back the supply with engineer-level technical support. Commercial structure stays between us and the OEM \u2014 our customers see one number, one accountable supplier.
          </p>
        </div>

        <div className="mt-16">
          <Link to="/contact" className="inline-flex items-center gap-2 bg-[#3d4f1f] hover:bg-[#2f3f15] text-white text-sm font-medium px-5 h-11 rounded-[3px]">
            Talk to an Engineer <ArrowUpRight size={15} strokeWidth={2.2} />
          </Link>
        </div>
      </div>
    </div>
  );
}
