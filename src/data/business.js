// Sete Leah contact details — change once, updates everywhere.
export const BIZ = {
  name: 'Sete Leah',
  tagline: 'Sales & Rental Service',
  phone: '+2347062334921',
  phoneDisplay: '0706 233 4921',
  whatsapp: '2347062334921',
  instagram: 'https://www.instagram.com/sete_leah_/',
  handle: '@sete_leah_',
  location: 'Lagos, Nigeria',
};

export const waUrl = (message = "Hello Sete Leah, I'd like to make an enquiry.") =>
  `https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent(message)}`;

export const naira = (millions) => `₦${Number(millions).toLocaleString('en-NG', { maximumFractionDigits: 1 })}M`;
