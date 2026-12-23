// ENGLISH. Every string a visitor can read. Same keys as the other languages:
// the build fails if they drift (see ./index.jsx). Text starting with TODO is a
// placeholder for the client's own words; a launched site may not contain any.
export default {
  meta: {
    title: 'TODO: business name, what it does, where', // 10–65 characters
    description: 'TODO: one or two sentences for search results: what the business offers, for whom, and where.', // 50–165
  },
  nav: { label: 'Main menu', about: 'About', services: 'Services', contact: 'Contact' },
  switcher: { aria: 'Language' },
  hero: {
    tagline: 'TODO: the one line a visitor should remember.',
    lead: 'TODO: one or two sentences saying what the business does, for whom, and where.',
    cta: 'Get in touch',
    secondary: 'See the services',
  },
  about: {
    heading: 'About',
    paragraphs: [
      'TODO: who runs the business and what they are qualified to do, in their own words.',
      'TODO: how they work, and why people choose them.',
    ],
  },
  services: {
    heading: 'Services',
    items: [
      { title: 'TODO: first service', text: 'TODO: what the customer gets, and who it is for.' },
      { title: 'TODO: second service', text: 'TODO: what the customer gets, and who it is for.' },
      { title: 'TODO: third service', text: 'TODO: what the customer gets, and who it is for.' },
    ],
  },
  contact: {
    heading: 'Contact',
    lead: 'TODO: the best way to get in touch, and how soon they answer.',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
  },
  footer: { backToTop: 'Back to top' },
}
