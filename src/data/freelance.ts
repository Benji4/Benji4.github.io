// "Work with me" section on the homepage.
// Set `availableFrom` to an ISO date (YYYY-MM-DD) to show the section.
// Set it to '' to hide the section and the nav link, for example once you're booked.

import { profile } from './cv';

export const availableFrom = '2027-01-01';

export const freelance = {
  positioning:
    'Independent Palantir Foundry & AI architect for (re)insurance and financial services, based in Bern and working across Switzerland.',
  offers: [
    {
      title: 'Foundry platform health check',
      duration: '2–3 weeks',
      text: 'A review of governance, ontology, costs and adoption, with a prioritised roadmap.',
    },
    {
      title: 'AIP use case to production',
      text: 'Taking an underwriting, claims or operations use case from prototype to a governed, adopted solution.',
    },
    {
      title: 'Interim data/AI architect',
      text: 'Senior capacity for platform or AI teams during build-outs or leadership transitions.',
    },
  ],
  trust: {
    lead: 'Trustworthy AI by design:',
    text: "I co-authored Deloitte Germany's Trustworthy AI guidance, and I build governance into AI solutions from day one.",
  },
  introCall: `mailto:${profile.email}?subject=${encodeURIComponent('Intro call')}`,
  email: `mailto:${profile.email}`,
};

export const isAvailable = availableFrom.trim() !== '';

// "1 January 2027"
export const availableFromLabel = isAvailable
  ? new Date(`${availableFrom}T00:00:00Z`).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    })
  : '';
