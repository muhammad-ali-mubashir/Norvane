// Site-wide settings. Change these in one place.
// Leave a value as '' and the site hides it rather than showing a placeholder.

export const site = {
  name: 'Norvane',
  legalName: 'Norvane', // e.g. 'Norvane Pty Ltd' once registered
  tagline: 'IT services with a clear bearing',
  description:
    'Norvane is an Australian IT services company. We build software, automate operations with AI, run cloud infrastructure and secure the systems behind growing businesses worldwide.',
  domain: 'norvane.au', // working assumption until the domain is bought
  url: 'https://norvane.au',
  email: 'hello@norvane.au',
  careersEmail: 'careers@norvane.au',
  privacyEmail: 'privacy@norvane.au',
  phone: '', // e.g. '+61 2 0000 0000'
  address: '', // e.g. 'Level 1, 1 Example Street, Sydney NSW 2000'
  country: 'Australia',
  abn: '', // e.g. '00 000 000 000'
  linkedin: '', // e.g. 'https://www.linkedin.com/company/norvane'
  // Optional: a form endpoint (Formspree, Web3Forms or similar) that accepts JSON posts.
  // When empty, the contact form opens the visitor's email app with the message filled in.
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',
};

// Business hours, used by the live status line and the contact page.
export const office = {
  city: 'Sydney',
  timeZone: 'Australia/Sydney',
  zoneLabel: 'Sydney time',
  opens: '09:00',
  closes: '17:30',
};

export const nav = [
  { label: 'Services', href: '/services/' },
  { label: 'Approach', href: '/approach/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'About', href: '/about/' },
  { label: 'Careers', href: '/careers/' },
];
