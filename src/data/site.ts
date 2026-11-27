// Site content, ported verbatim from the WordPress theme (norva_nav_links,
// template-parts/trusted-by.php, get-paid-upfront.php, who-its-for.php, features.php).
// Every string here is the approved copy. Nothing is generated.

export const navLinks = [
  { label: 'Payment flexibility', href: '#payment-flexibility' },
  { label: 'Get paid upfront', href: '#get-paid-upfront' },
  { label: 'Who it’s for', href: '#who-its-for' },
  { label: 'Features', href: '#features' },
];

export const stats = [
  { value: '2,000+', label: 'vendors and buyers' },
  { value: '30+', label: 'countries' },
];

export const audiences = [
  {
    title: 'Vendors & manufacturers',
    copy: 'Sell on terms and get paid when the deal closes.',
    img: '/assets/img/who-vendors.webp',
    alt: 'Pre-dawn light over a misty forest ridge',
  },
  {
    title: 'Resellers & partners',
    copy: 'Offer the net terms buyers expect, without the wait.',
    img: '/assets/img/who-resellers.webp',
    alt: 'A stream branching over mossy stones, seen from above',
  },
  {
    title: 'B2B buyers',
    copy: 'Buy now. Pay monthly or quarterly, up to 24 months.',
    img: '/assets/img/who-buyers.webp',
    alt: 'A still forest pond with a single leaf on the surface',
  },
];

export const figures = [
  { label: 'Invoice value', value: '$186,400', lime: false },
  { label: 'Paid upfront', value: '$24,000.00', lime: true },
  { label: 'Approved credit line', value: '$120,000', lime: false },
];

export const features = [
  { title: 'Paid upfront', icon: 'paid-upfront', copy: 'Vendors are paid when the deal closes.' },
  { title: 'Flexible terms', icon: 'flexible-terms', copy: 'Monthly or quarterly, up to 24 months.' },
  { title: 'Fast AI decisions', icon: 'ai-decision', copy: 'Automated decisions, returned before you book.' },
  { title: 'Software & hardware', icon: 'software-hardware', copy: 'Licences, subscriptions and equipment.' },
  { title: 'Clear reporting', icon: 'clear-reporting', copy: 'Every deal, payment and balance in one view.' },
  { title: 'Worldwide', icon: 'worldwide', copy: 'Cross-border deals in multiple currencies.' },
];

export const faq = [
  { q: 'What does Norva finance?', a: 'Software licences and subscriptions, and hardware purchases, sold business to business.' },
  { q: 'When do vendors get paid?', a: 'When the deal closes. Norva funds the invoice and carries the buyer’s payment plan.' },
  { q: 'How do buyers pay?', a: 'Monthly or quarterly, over a term of up to 24 months. Terms are confirmed at booking.' },
  { q: 'How does the decision work?', a: 'The decision is automated. Final terms are confirmed when you book a demo.' },
  { q: 'Does Norva work across borders?', a: 'Yes. Norva supports cross-border deals in multiple currencies.' },
];
