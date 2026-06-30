import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { CATEGORIES, COMPANY } from '../data/mock';
import { toast } from '../hooks/use-toast';

export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', location: '', interest: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.company || !form.message) {
      toast({ title: 'Please fill the required fields', description: 'Name, Company and Message are required.' });
      return;
    }
    try {
      const stored = JSON.parse(localStorage.getItem('bservotech_quotes') || '[]');
      stored.push({ ...form, ts: new Date().toISOString() });
      localStorage.setItem('bservotech_quotes', JSON.stringify(stored));
    } catch (e) { /* ignore */ }
    toast({ title: 'Request received', description: 'An engineer from BServotech will be in touch shortly.' });
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">Contact / Request a Quote</div>
        <h1 className="mt-4 font-display font-semibold text-4xl sm:text-6xl md:text-[72px] leading-[0.98] tracking-[-0.035em] max-w-4xl">
          Send the spec. We\u2019ll come back with the shortlist.
        </h1>
        <p className="mt-7 max-w-2xl text-[16px] text-[#0a0a0a]/70 leading-relaxed">
          Tell us the application, the environment, and the constraints. The more specific, the faster we can quote.
        </p>

        <div className="mt-14 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7">
            {submitted ? (
              <div className="rounded-[6px] border border-black/10 bg-white p-10 text-center">
                <div className="mx-auto w-12 h-12 grid place-items-center rounded-full bg-[#556b2f]/10 text-[#556b2f]">
                  <CheckCircle2 size={26} />
                </div>
                <h3 className="mt-5 font-display font-semibold text-2xl tracking-tight">Request received.</h3>
                <p className="mt-3 text-[15px] text-[#0a0a0a]/65 max-w-md mx-auto">An engineer will get back within one working day. For urgent requirements, email us directly at <span className="font-medium text-[#0a0a0a]">{COMPANY.email}</span>.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', company: '', location: '', interest: '', message: '' }); }} className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#556b2f]">
                  Send another <ArrowUpRight size={14} />
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="rounded-[6px] border border-black/10 bg-white p-7 md:p-10 space-y-6">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <Label className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">Name *</Label>
                    <Input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" className="mt-2 rounded-[3px]" />
                  </div>
                  <div>
                    <Label className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">Company *</Label>
                    <Input value={form.company} onChange={(e) => update('company', e.target.value)} placeholder="Company name" className="mt-2 rounded-[3px]" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <Label className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">Plant / Location</Label>
                    <Input value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="City / Plant" className="mt-2 rounded-[3px]" />
                  </div>
                  <div>
                    <Label className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">Product / Application Interest</Label>
                    <Select value={form.interest} onValueChange={(v) => update('interest', v)}>
                      <SelectTrigger className="mt-2 rounded-[3px]"><SelectValue placeholder="Select a category" /></SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((c) => <SelectItem key={c.slug} value={c.slug}>{c.title}</SelectItem>)}
                        <SelectItem value="other">Other / Not sure</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">Message *</Label>
                  <Textarea value={form.message} onChange={(e) => update('message', e.target.value)} rows={6} placeholder="Tell us about the application, environment, and quantity." className="mt-2 rounded-[3px]" />
                </div>
                <button type="submit" className="inline-flex items-center gap-2 bg-[#556b2f] hover:bg-[#455a26] text-white text-sm font-medium px-5 h-11 rounded-[3px] transition-colors">
                  Send Request <ArrowUpRight size={15} strokeWidth={2.2} />
                </button>
              </form>
            )}
          </div>

          <aside className="md:col-span-5 space-y-5">
            <div className="rounded-[6px] border border-black/10 bg-white p-7">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/55">Direct Contact</div>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex justify-between gap-4 border-b border-black/5 pb-3"><span className="text-[#0a0a0a]/60">Email</span><span className="font-medium">{COMPANY.email}</span></li>
                <li className="flex justify-between gap-4 border-b border-black/5 pb-3"><span className="text-[#0a0a0a]/60">Phone</span><span className="font-medium">{COMPANY.phone}</span></li>
                <li className="flex justify-between gap-4"><span className="text-[#0a0a0a]/60">HQ</span><span className="font-medium">{COMPANY.city}</span></li>
              </ul>
            </div>
            <div className="rounded-[6px] bg-[#2d3a1f] text-white p-7">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">What to expect</div>
              <ol className="mt-5 space-y-3 text-sm text-white/85 list-decimal list-inside marker:text-white/40">
                <li>Engineer review of your application and environment.</li>
                <li>Recommended brand & spec, with alternatives.</li>
                <li>Quote with stock status and lead time.</li>
                <li>Optional commissioning & on-site support.</li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
