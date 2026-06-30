import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../data/mock';

export default function WhatWeDeal() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">What We Deal</div>
        <h1 className="mt-4 font-display font-semibold text-4xl sm:text-6xl md:text-[80px] leading-[0.98] tracking-[-0.035em] max-w-5xl">
          A small, deliberate shelf. Each brand earns its slot.
        </h1>
        <p className="mt-7 max-w-2xl text-[16px] text-[#0a0a0a]/70 leading-relaxed">
          We carry five categories of components for heavy industry. The selection philosophy is the same across all of them: chosen for field-proven reliability and total cost of ownership in failure-critical environments, not for lowest unit price.
        </p>
      </div>

      <div className="max-w-[1400px] mx-auto px-5 md:px-10 mt-20 space-y-5">
        {CATEGORIES.map((c, i) => (
          <Link to={`/what-we-deal/${c.slug}`} key={c.slug} className="group block rounded-[6px] border border-black/10 bg-white overflow-hidden lift hover:border-black/20">
            <div className="grid md:grid-cols-12">
              <div className="md:col-span-5 aspect-[16/10] md:aspect-auto overflow-hidden">
                <img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
              </div>
              <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3d4f1f]">.0{i + 1}</div>
                <h2 className="mt-3 font-display font-semibold text-3xl md:text-4xl tracking-[-0.025em] leading-[1.05]">{c.title}</h2>
                <p className="mt-4 text-[15px] text-[#0a0a0a]/70 leading-relaxed max-w-2xl">{c.short}</p>
                <div className="mt-5 text-sm text-[#0a0a0a]/55"><span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/45 mr-2">Brand</span>{c.brand}</div>
                <div className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#3d4f1f]">
                  See category details <ArrowUpRight size={15} strokeWidth={2.2} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
