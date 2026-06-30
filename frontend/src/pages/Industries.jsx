import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '../data/mock';

export default function Industries() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">Industries</div>
        <h1 className="mt-4 font-display font-semibold text-4xl sm:text-6xl md:text-[80px] leading-[0.98] tracking-[-0.035em] max-w-5xl">
          Reframe the catalog by buyer.
        </h1>
        <p className="mt-7 max-w-2xl text-[16px] text-[#0a0a0a]/70 leading-relaxed">
          \u201cI run a steel plant. What do you have for me?\u201d That is the question we organised this around. For each industry, here is the part of our shelf you should care about.
        </p>
      </div>

      <div className="max-w-[1400px] mx-auto px-5 md:px-10 mt-20 space-y-px bg-black/10 border border-black/10 rounded-[3px] overflow-hidden">
        {INDUSTRIES.map((ind, i) => (
          <div key={ind.name} className="bg-[#f4f3ee] grid md:grid-cols-12 gap-6 p-8 md:p-10">
            <div className="md:col-span-3">
              <div className="font-mono text-[11px] tracking-[0.16em] text-[#1d3eff]">.0{i + 1}</div>
              <h2 className="mt-3 font-display font-semibold text-2xl md:text-3xl tracking-[-0.02em]">{ind.name}</h2>
            </div>
            <div className="md:col-span-7">
              <p className="text-[15px] text-[#0a0a0a]/75 leading-[1.7]">{ind.body}</p>
            </div>
            <div className="md:col-span-2 flex md:justify-end items-start">
              <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-medium text-[#1d3eff] hover:text-[#1733e0]">
                Spec it <ArrowUpRight size={14} strokeWidth={2.2} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto px-5 md:px-10 mt-20">
        <div className="rounded-[6px] bg-[#0e1849] text-white p-10 md:p-16 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">Your application</div>
            <h3 className="mt-3 font-display font-semibold text-3xl md:text-4xl leading-[1.05] tracking-[-0.02em]">Send us the spec. We\u2019ll come back with the shortlist.</h3>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-[#0e1849] text-sm font-medium px-5 h-11 rounded-[3px] hover:bg-white/90">
              Request a Quote <ArrowUpRight size={15} strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
