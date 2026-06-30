import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 max-w-[1100px] mx-auto px-5 md:px-10 pb-28">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">About BServotech</div>
      <h1 className="mt-4 font-display font-semibold text-4xl sm:text-6xl md:text-[80px] leading-[0.98] tracking-[-0.035em]">
        An engineer who happens to sell.
      </h1>

      <div className="mt-16 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-7 space-y-6 text-[16px] leading-[1.7] text-[#0a0a0a]/80">
          <p>
            <strong className="text-[#0a0a0a]">[FOUNDER NAME]</strong> spent roughly two decades inside the kind of plants and programs most distributors only read about. The first arc was at <strong className="text-[#0a0a0a]">Moog</strong> \u2014 precision motion control, aerospace and defence \u2014 where a component failure isn't a downtime ticket, it's a safety event. The second arc was at <strong className="text-[#0a0a0a]">JSW</strong> \u2014 steel, energy, infrastructure \u2014 where a sensor that gives up in the heat above a continuous caster takes a multi-crore line down with it.
          </p>
          <p>
            BServotech grew out of one observation across both of those worlds: the components that actually hold up in failure-critical environments are not the ones that win on unit price, and the people specifying them rarely have the time to relitigate that fight inside every PO. So we built a small, deliberate shelf of brands that are already specifiable inside major Indian plants \u2014 and we stand behind them with engineer-level support.
          </p>
          <p>
            We are not a marketplace. We are not a generic trader. We carry what we would have specified ourselves on the other side of the table, and we say no to the rest.
          </p>
        </div>
        <aside className="md:col-span-5">
          <div className="rounded-[4px] border border-black/10 bg-white p-7">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/55">Background</div>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex justify-between gap-4 border-b border-black/5 pb-3"><span className="text-[#0a0a0a]/60">Precision motion control</span><span className="font-medium">Moog</span></li>
              <li className="flex justify-between gap-4 border-b border-black/5 pb-3"><span className="text-[#0a0a0a]/60">Steel, energy, infra</span><span className="font-medium">JSW</span></li>
              <li className="flex justify-between gap-4 border-b border-black/5 pb-3"><span className="text-[#0a0a0a]/60">Domain experience</span><span className="font-medium">~20 years</span></li>
              <li className="flex justify-between gap-4"><span className="text-[#0a0a0a]/60">Headquarters</span><span className="font-medium">[CITY], India</span></li>
            </ul>
          </div>
        </aside>
      </div>

      <div className="mt-24 grid md:grid-cols-3 gap-px bg-black/10 border border-black/10 rounded-[3px] overflow-hidden">
        {[
          { t: 'Solutions over transactions', d: 'We optimise for line uptime, not for the next PO.' },
          { t: 'Reliability over lowest price', d: 'Every brand on the shelf is there for a reason.' },
          { t: "An engineer's judgement", d: 'Behind every recommendation, not a price list.' },
        ].map((b) => (
          <div key={b.t} className="bg-[#f4f3ee] p-7">
            <h3 className="font-display font-semibold text-lg tracking-tight">{b.t}</h3>
            <p className="mt-3 text-sm text-[#0a0a0a]/65 leading-relaxed">{b.d}</p>
          </div>
        ))}
      </div>

      <div className="mt-20">
        <Link to="/contact" className="inline-flex items-center gap-2 bg-[#1d3eff] hover:bg-[#1733e0] text-white text-sm font-medium px-5 h-11 rounded-[3px]">
          Talk to the Founder <ArrowUpRight size={15} strokeWidth={2.2} />
        </Link>
      </div>
    </div>
  );
}
