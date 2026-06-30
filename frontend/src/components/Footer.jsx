import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY, CATEGORIES } from '../data/mock';

export default function Footer() {
  return (
    <footer className="bg-[#0e1849] text-white">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-20 pb-10">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60 mb-4">Schedule a Conversation</div>
            <h3 className="font-display text-4xl md:text-5xl font-semibold leading-[1.05] tracking-tight">
              Spec a component<br />for your hardest spot.
            </h3>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 bg-white text-[#0e1849] text-sm font-medium px-5 h-11 rounded-[3px] hover:bg-white/90 transition-colors">
              Request a Quote <ArrowUpRight size={15} strokeWidth={2.2} />
            </Link>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 mb-3">Company</div>
              <ul className="space-y-2">
                <li><Link to="/about" className="hover:text-white text-white/85">About</Link></li>
                <li><Link to="/approach" className="hover:text-white text-white/85">Our Approach</Link></li>
                <li><Link to="/industries" className="hover:text-white text-white/85">Industries</Link></li>
                <li><Link to="/contact" className="hover:text-white text-white/85">Contact</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 mb-3">What We Deal</div>
              <ul className="space-y-2">
                {CATEGORIES.map((c) => (
                  <li key={c.slug}><Link to={`/what-we-deal/${c.slug}`} className="hover:text-white text-white/85">{c.title}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 mb-3">Contact</div>
              <ul className="space-y-2 text-white/85">
                <li>{COMPANY.email}</li>
                <li>{COMPANY.phone}</li>
                <li>{COMPANY.city}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/50">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 grid place-items-center bg-[#1d3eff] text-white font-display font-bold rounded-[2px] text-[10px]">B</span>
            <span>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</span>
          </div>
          <div className="font-mono uppercase tracking-[0.16em]">Built for failure-critical environments.</div>
        </div>
      </div>
    </footer>
  );
}
