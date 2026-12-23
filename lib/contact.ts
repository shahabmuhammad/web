// Shared by the contact form and its API route.
export const SERVICES: Record<string, string> = {
  'new-build': 'A new build',
  fix: 'Fix or finish an existing project',
  ai: 'An AI agent or automation',
  support: 'Ongoing support',
  unsure: 'Not sure yet',
};
export const BUDGETS: Record<string, string> = {
  b1: 'Under $10,000',
  b2: '$10,000 – $25,000',
  b3: '$25,000 – $50,000',
  b4: '$50,000+',
  unsure: 'Not sure yet',
};
export const LIMITS = { name: 120, email: 200, tools: 300, message: 5000, messageMin: 20 };
export const FALLBACK_EMAIL = 'aisrtix@gmail.com';
