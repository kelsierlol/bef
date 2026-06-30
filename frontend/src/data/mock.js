// Mock data for BServotech site
export const COMPANY = {
  name: 'BServotech',
  tagline: 'Precision Industrial Components for the Conditions That Destroy Ordinary Ones.',
  subtagline: "Curated, field-proven components for failure-critical environments \u2014 high heat, shock, vibration, contaminants, EMI. Chosen for total cost of ownership, not the lowest unit price.",
  email: 'contact@bservotech.com',
  phone: '+91 \u2014 [PHONE]',
  city: '[CITY], India',
};

export const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'What We Deal', href: '/what-we-deal' },
  { label: 'Industries', href: '/industries' },
  { label: 'Approach', href: '/approach' },
  { label: 'FAQ', href: '/#faq' },
];

// "Built by engineers from" — Moog + JSW (text-only marks since logos can't be used)
export const PEDIGREE = ['Moog', 'JSW Steel', 'Aerospace & Defence', 'Heavy Manufacturing'];

export const STEPS = [
  {
    tag: 'STEP 1',
    title: 'Application Discovery',
    body: 'We sit with your maintenance and engineering teams to map the failure-critical points in your line \u2014 the spots where downtime is measured in lakhs per hour, not in part cost. We learn the environment: temperature, contamination, shock, EMI, duty cycle.',
    cta: 'Talk to an Engineer',
    href: '/contact',
    image: 'https://images.unsplash.com/photo-1624027492684-327af1fb7559?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwxfHxzdGVlbCUyMG1pbGwlMjBtb2x0ZW58ZW58MHx8fHwxNzgyMjI0MzQzfDA&ixlib=rb-4.1.0&q=85',
  },
  {
    tag: 'STEP 2',
    title: 'Specification & Selection',
    body: 'We specify the right component from a curated shelf \u2014 brands selected for OEM-approval status, harsh-environment track record, and long service life. If a substitute is cheaper but riskier, we tell you. If the original spec is overkill, we tell you that too.',
    cta: 'See What We Deal',
    href: '/what-we-deal',
    image: 'https://images.pexels.com/photos/37769416/pexels-photo-37769416.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    tag: 'STEP 3',
    title: 'Stocking, Dispatch & Support',
    body: 'Components are stocked domestically for short-lead-time dispatch. We back the supply with technical support \u2014 application sizing, drawing review, on-site commissioning assistance \u2014 from people who have actually run this equipment.',
    cta: 'Request a Quote',
    href: '/contact',
    image: 'https://images.unsplash.com/photo-1766157669300-8ade8059b379?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwyfHxoeWRyYXVsaWMlMjBjeWxpbmRlciUyMGluZHVzdHJpYWx8ZW58MHx8fHwxNzgyMjI0MzQzfDA&ixlib=rb-4.1.0&q=85',
  },
  {
    tag: 'ONGOING',
    title: 'Field Support & Re-Spec',
    body: 'After delivery we stay on the line. Failure post-mortems, environment changes, line upgrades \u2014 the spec evolves with the plant. We treat each customer as a long engineering relationship, not a single PO.',
    cta: 'Talk to an Engineer',
    href: '/contact',
    image: 'https://images.pexels.com/photos/32845680/pexels-photo-32845680.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
];

export const WHY_POINTS = [
  { n: '.01', title: 'Reliability Over Unit Price', body: 'Every brand we carry is selected for field-proven performance in failure-critical environments. The cost of unplanned downtime is many times the cost of the part.' },
  { n: '.02', title: 'Specifiable, OEM-Approved Brands', body: 'We carry brands that already sit on the approved-vendor lists at major Indian plants \u2014 i.e. specifiable where substitutes are not allowed.' },
  { n: '.03', title: 'Domestic Stocking', body: 'Components stocked in India for short-lead-time dispatch. A small part should never hold up a line.' },
  { n: '.04', title: 'Engineer-Led Support', body: 'Application sizing, drawing review, commissioning help \u2014 from people who have actually operated this equipment in steel and energy environments.' },
];

export const CATEGORIES = [
  {
    slug: 'position-sensing-motion-control',
    title: 'Position Sensing & Motion Control',
    short: 'Failure-free absolute position feedback for the harshest spots in the plant.',
    brand: 'NSD (AbsoCoder)',
    serves: 'Continuous casting, hot strip mill (looper, AGC), hot-metal cranes, dam & water gates.',
    why: 'No contact parts. No electronics inside the sensor head. Survives heat, shock, vibration, contaminants and submersion where ordinary encoders die. In catastrophic-failure applications, reliability beats unit price.',
    industries: ['Steel', 'Energy', 'Heavy Manufacturing', 'Infrastructure'],
    image: 'https://images.pexels.com/photos/36532643/pexels-photo-36532643.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    slug: 'hydraulics-proportional-control',
    title: 'Hydraulics & Proportional Control',
    short: 'Engineering-grade hydraulics for demanding, high-precision motion.',
    brand: 'ATOS \u00b7 Hydraulic cylinders \u00b7 Plunger valves',
    serves: 'Mill stand control, press lines, gate actuation, precision proportional motion.',
    why: 'ATOS for precision proportional control and because it is on the approved/preferred OEM lists at major Indian plants \u2014 specifiable where substitutes are not allowed. Italian engineering for failure-critical motion control. [Cylinder & plunger-valve brands to be confirmed before publishing.]',
    industries: ['Steel', 'Heavy Manufacturing', 'Energy'],
    image: 'https://images.unsplash.com/photo-1766157669300-8ade8059b379?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwyfHxoeWRyYXVsaWMlMjBjeWxpbmRlciUyMGluZHVzdHJpYWx8ZW58MHx8fHwxNzgyMjI0MzQzfDA&ixlib=rb-4.1.0&q=85',
  },
  {
    slug: 'fluid-management-lubrication',
    title: 'Fluid Management & Lubrication',
    short: 'Contamination control and fluid longevity for everything downstream.',
    brand: 'Oil filtration & dehydration systems \u00b7 [Lubricant partner \u2014 to confirm]',
    serves: 'Hydraulic systems, gearboxes, rotating equipment, metalworking & quenching media.',
    why: 'Clean fluid is the cheapest insurance in a plant. Filtration and water-removal systems extend the life of expensive hydraulic and rotating equipment downstream. Cutting oils, quenching media, rust preventives and cleaning fluids selected for heavy-industry duty.',
    industries: ['Steel', 'Heavy Manufacturing', 'Oil & Gas', 'Energy'],
    image: 'https://images.unsplash.com/photo-1761414500570-0b835cdcf3c8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwyfHxzdGVlbCUyMG1pbGwlMjBtb2x0ZW58ZW58MHx8fHwxNzgyMjI0MzQzfDA&ixlib=rb-4.1.0&q=85',
  },
  {
    slug: 'industrial-lighting',
    title: 'Industrial Lighting',
    short: 'Rugged professional-grade illumination for plant floor, maintenance and security.',
    brand: 'Nextorch (incl. E51D)',
    serves: 'Maintenance crews, security teams, night-shift operations, confined-space inspection.',
    why: 'Built for the realities of an Indian plant: dust, heat, drops onto concrete. Field-proven in heavy-industry conditions and stocked for immediate dispatch.',
    industries: ['Steel', 'Energy', 'Oil & Gas', 'Infrastructure', 'Aerospace & Defence'],
    image: 'https://images.pexels.com/photos/37769416/pexels-photo-37769416.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    slug: 'mro-spares-fittings',
    title: 'MRO Spares & Fittings',
    short: 'Quality consumables and spares with reliable availability.',
    brand: 'SS fittings \u00b7 General MRO spares',
    serves: 'Day-to-day plant maintenance, line uptime, breakdown response.',
    why: 'A small fitting should never hold up a line. We stock quality consumables and spares so reorders are short-lead-time and predictable.',
    industries: ['Steel', 'Energy', 'Heavy Manufacturing', 'Oil & Gas', 'Infrastructure'],
    image: 'https://images.pexels.com/photos/32845680/pexels-photo-32845680.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
];

export const INDUSTRIES = [
  { name: 'Steel', body: 'Lead vertical. Continuous casting position feedback, hot strip mill looper & AGC, hot-metal crane sensing, mill-stand hydraulics, lubrication and filtration, MRO spares.' },
  { name: 'Energy', body: 'Position sensing for water and dam gates, hydraulic actuation, fluid contamination control, plant maintenance lighting and consumables.' },
  { name: 'Oil & Gas', body: 'Filtration and dehydration of working fluids, rugged industrial lighting for maintenance and inspection, SS fittings.' },
  { name: 'Heavy Manufacturing', body: 'Proportional hydraulic control for press lines and forming equipment, motion sensing for crane and conveyor systems, MRO spares.' },
  { name: 'Infrastructure', body: 'Position feedback on dam and lock gates, lighting and consumables for civil and large-project sites.' },
  { name: 'Aerospace & Defence', body: 'Precision motion-control components and rugged field lighting drawn from a Moog-trained engineering background.' },
];

export const FAQS = [
  { q: 'Are you a trader or a technical partner?', a: 'A technical partner. We curate a small set of brands chosen for failure-critical environments, help you spec the right one, and stand behind the supply with engineer-level support. We do not list every part on the market.' },
  { q: 'How fast can you deliver?', a: 'Our core SKUs are stocked domestically for short-lead-time dispatch. Imported items run on the OEM lead time, but we keep buffer stock on the most failure-critical lines.' },
  { q: 'Can you help spec a component for a new application?', a: 'Yes. Send us the application \u2014 environment, motion profile, duty cycle, mounting constraints. We respond with a recommended spec, drawings if useful, and an alternative if a different brand is a better fit.' },
  { q: 'Do you support commissioning?', a: 'Yes, we provide commissioning and field support either remotely or on site, depending on the criticality and the location.' },
  { q: 'What industries do you focus on?', a: 'Steel as the lead vertical, then energy, oil & gas, heavy manufacturing, infrastructure, and aerospace & defence.' },
  { q: 'Why don\u2019t you list prices?', a: 'Pricing depends on application, quantity, and lead time. Send us the requirement and we will come back with a quote.' },
  { q: 'Can you replace a brand we already use?', a: 'Sometimes yes, sometimes no \u2014 in plants where the OEM-approved vendor list locks the brand, we will tell you that and supply the listed brand. Where alternatives are accepted, we propose the option that maximises uptime over part cost.' },
];
