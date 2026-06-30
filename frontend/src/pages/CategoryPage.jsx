import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { CATEGORIES } from '../data/mock';

export default function CategoryPage() {
  const { slug } = useParams();
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return <Navigate to="/what-we-deal" replace />;

  const idx = CATEGORIES.findIndex((c) => c.slug === slug);
  const next = CATEGORIES[(idx + 1) % CATEGORIES.length];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <Link to="/what-we-deal" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a]/60 hover:text-[#0a0a0a]">
          <ArrowLeft size={13} /> All categories
        </Link>

        <div className="mt-8 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1d3eff]">Category</div>
            <h1 className="mt-3 font-display font-semibold text-4xl sm:text-6xl md:text-[72px] leading-[0.98] tracking-[-0.035em]">{cat.title}</h1>
            <p className="mt-7 text-[16px] text-[#0a0a0a]/70 leading-relaxed max-w-xl">{cat.short}</p>
          </div>
          <div className="md:col-span-5">
            <div className="rounded-[4px] overflow-hidden aspect-[4/3]">
              <img src={cat.image} alt={cat.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-8 space-y-12">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a]/55">The Brand We Carry</div>
              <div className="mt-3 font-display font-semibold text-2xl md:text-3xl tracking-tight">{cat.brand}</div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a]/55">Why This Brand</div>
              <p className="mt-3 text-[16px] leading-[1.7] text-[#0a0a0a]/80 max-w-2xl">{cat.why}</p>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a]/55">Where It Serves</div>
              <p className="mt-3 text-[16px] leading-[1.7] text-[#0a0a0a]/80 max-w-2xl">{cat.serves}</p>
            </div>
          </div>
          <aside className="md:col-span-4">
            <div className="rounded-[4px] border border-black/10 bg-white p-7 sticky top-24">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/55">Industries</div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cat.industries.map((ind) => (
                  <li key={ind} className="text-xs px-2.5 py-1 rounded-[2px] bg-[#0e1849] text-white font-mono uppercase tracking-[0.12em]">{ind}</li>
                ))}
              </ul>
              <Link to="/contact" className="mt-7 inline-flex items-center justify-between gap-2 w-full bg-[#1d3eff] hover:bg-[#1733e0] text-white text-sm font-medium px-4 h-11 rounded-[3px]">
                Request a Quote <ArrowUpRight size={15} />
              </Link>
              <Link to="/contact" className="mt-2 inline-flex items-center justify-between gap-2 w-full bg-[#0e1849] text-white text-sm font-medium px-4 h-11 rounded-[3px] hover:bg-[#0a1238]">
                Talk to an Engineer <ArrowUpRight size={15} />
              </Link>
            </div>
          </aside>
        </div>

        <div className="mt-24 pt-10 border-t border-black/10 flex items-center justify-between">
          <div className="text-sm text-[#0a0a0a]/55">Next category</div>
          <Link to={`/what-we-deal/${next.slug}`} className="group inline-flex items-center gap-3">
            <span className="font-display font-semibold text-xl md:text-2xl tracking-tight">{next.title}</span>
            <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
