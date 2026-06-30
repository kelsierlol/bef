import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, COMPANY } from '../data/mock';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${scrolled ? 'bg-white/85 backdrop-blur-md border-b border-black/5' : 'bg-transparent'}`}>
      <nav className="max-w-[1400px] mx-auto h-16 px-5 md:px-10 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-7 h-7 grid place-items-center bg-[#3d4f1f] text-white font-display font-bold rounded-[3px] text-sm group-hover:scale-[1.04] transition-transform">B</span>
          <span className={`font-display font-semibold tracking-tight text-[15px] ${scrolled ? 'text-[#0a0a0a]' : 'text-white'}`}>{COMPANY.name}</span>
        </Link>

        <div className="hidden md:flex items-center gap-9 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((l) => (
            l.href.startsWith('/#') ? (
              <a key={l.href} href={l.href} className={`font-mono text-[11px] uppercase tracking-[0.14em] underline-link ${scrolled ? 'text-[#0a0a0a]/80 hover:text-[#0a0a0a]' : 'text-white/85 hover:text-white'}`}>{l.label}</a>
            ) : (
              <Link key={l.href} to={l.href} className={`font-mono text-[11px] uppercase tracking-[0.14em] underline-link ${scrolled ? 'text-[#0a0a0a]/80 hover:text-[#0a0a0a]' : 'text-white/85 hover:text-white'}`}>{l.label}</Link>
            )
          ))}
        </div>

        <div className="hidden md:flex items-center">
          <Link to="/contact" className="inline-flex items-center gap-2 bg-[#3d4f1f] hover:bg-[#2f3f15] text-white text-sm font-medium px-4 h-9 rounded-[3px] transition-colors">
            Request a Quote <ArrowUpRight size={14} strokeWidth={2.2} />
          </Link>
        </div>

        <button className="md:hidden p-2" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-black/5 bg-[#ffffff]">
          <div className="px-5 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((l) => (
              l.href.startsWith('/#')
                ? <a key={l.href} href={l.href} className="font-mono text-[11px] uppercase tracking-[0.14em] py-2">{l.label}</a>
                : <Link key={l.href} to={l.href} className="font-mono text-[11px] uppercase tracking-[0.14em] py-2">{l.label}</Link>
            ))}
            <Link to="/contact" className="mt-2 inline-flex items-center justify-between gap-2 bg-[#3d4f1f] text-white text-sm font-medium px-4 h-10 rounded-[3px]">
              Request a Quote <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
