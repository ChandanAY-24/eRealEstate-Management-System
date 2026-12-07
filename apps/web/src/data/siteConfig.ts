export interface BranchOffice {
  city: string
  label: string
  address: string
  phone: string
  lat: number
  lng: number
}

export const SITE_CONFIG = {
  brandName: 'eRealEstateMS',
  productTagline: 'AI Real Estate OS',
  companyLegalName: 'Apex Realty India Demo Pvt. Ltd. [DEMO PLACEHOLDER]',
  reraRegistrationNo: 'PRM/KA/RERA/1251/446/AG/190101 [DEMO]',
  gstin: '29AABCA1234F1Z5 [DEMO]',
  cin: 'U70109KA2026PTC000001 [DEMO]',
  supportEmail: 'hello@erealestate-demo.in',
  supportPhone: '+91 80 4123 9000',
  whatsappNumber: '+91 98450 00000',
  officeHours: 'Mon – Sat · 09:30 AM – 07:30 PM IST',
  copyright: '© 2026 eRealEstateMS (Apex Realty India Demo). All rights reserved.',

  demoCredentials: [
    {
      role: 'Real Estate Agent',
      email: 'priya.agent@erealestate-demo.in',
      passwordHint: 'Demo@Agent2026',
      route: '/agent/crm',
    },
    {
      role: 'Branch / Org Admin',
      email: 'vikram.admin@erealestate-demo.in',
      passwordHint: 'Demo@Admin2026',
      route: '/admin/branches',
    },
    {
      role: 'Property Owner',
      email: 'rajeshwari.owner@erealestate-demo.in',
      passwordHint: 'Demo@Owner2026',
      route: '/owner/listings',
    },
    {
      role: 'Buyer / Tenant',
      email: 'aarav.buyer@erealestate-demo.in',
      passwordHint: 'Demo@Buyer2026',
      route: '/marketplace',
    },
  ],

  branches: [
    {
      city: 'Bengaluru',
      label: 'HQ · Indiranagar',
      address: '100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
      phone: '+91 80 4123 9000',
      lat: 12.9784,
      lng: 77.6408,
    },
    {
      city: 'Mumbai',
      label: 'West Hub · Bandra West',
      address: 'Linking Road, Bandra West, Mumbai 400050',
      phone: '+91 22 4901 2200',
      lat: 19.0596,
      lng: 72.8295,
    },
    {
      city: 'Pune',
      label: 'Deccan Hub · Koregaon Park',
      address: 'Lane 7, Koregaon Park, Pune 411001',
      phone: '+91 20 4812 3300',
      lat: 18.5362,
      lng: 73.894,
    },
    {
      city: 'Gurugram',
      label: 'NCR Hub · DLF Phase 5',
      address: 'Golf Course Road, DLF Phase 5, Gurugram 122009',
      phone: '+91 124 456 7800',
      lat: 28.4366,
      lng: 77.0987,
    },
    {
      city: 'Kolkata',
      label: 'East Hub · Salt Lake Sector V',
      address: 'GP Block, Sector V, Bidhannagar, Kolkata 700091',
      phone: '+91 33 4012 6500',
      lat: 22.5726,
      lng: 88.431,
    },
  ] satisfies BranchOffice[],

  socialLinks: [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      href: 'https://wa.me/919845000000',
      handle: '+91 98450 00000',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      href: 'https://linkedin.com',
      handle: '@erealestatems',
    },
    {
      id: 'x',
      name: 'X / Twitter',
      href: 'https://x.com',
      handle: '@erealestatems_in',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      href: 'https://instagram.com',
      handle: '@erealestatems',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      href: 'https://youtube.com',
      handle: 'eRealEstateMS',
    },
  ] as const,
}
