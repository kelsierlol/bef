import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

export default function FAQSection({ items }) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((it, i) => (
        <AccordionItem key={i} value={`item-${i}`} className="border-b border-black/10">
          <AccordionTrigger className="py-5 text-left font-display text-base md:text-lg font-medium tracking-tight hover:no-underline">
            {it.q}
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-[15px] text-[#0a0a0a]/70 leading-relaxed">
            {it.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
