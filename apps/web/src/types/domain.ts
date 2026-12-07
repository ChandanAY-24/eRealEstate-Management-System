export type DemoPersonaId =
  | 'buyer'
  | 'agent'
  | 'owner'
  | 'branch_admin'
  | 'super_admin'

export interface PersonaProfile {
  id: DemoPersonaId
  label: string
  roleTitle: string
  tier: 'External' | 'Operational' | 'Organization' | 'Platform'
  userName: string
  organizationName: string
  branchName: string
  basePath: string
  homeRoute: string
  defaultNav: NavSectionId
  allowedNavs: NavSectionId[]
}

export type NavSectionId =
  | 'marketplace'
  | 'ai-matching'
  | 'inventory'
  | 'crm-pipeline'
  | 'agent-pos'
  | 'visits'
  | 'deals'
  | 'inbox'
  | 'docs'
  | 'finance'
  | 'owner-listings'
  | 'org-branches'
  | 'iam-rbac'

export interface NavItem {
  id: NavSectionId
  label: string
  specId: string
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'marketplace', label: 'Public Marketplace', specId: 'FEAT-004' },
  { id: 'ai-matching', label: 'AI Property Match', specId: 'FEAT-006' },
  { id: 'inventory', label: 'Property Inventory', specId: 'FEAT-003' },
  { id: 'crm-pipeline', label: 'CRM & 12-Stage Pipeline', specId: 'FEAT-005' },
  { id: 'agent-pos', label: 'Deal & Token POS', specId: 'FEAT-010' },
  { id: 'visits', label: 'Site Visits', specId: 'FEAT-008' },
  { id: 'deals', label: 'Deals & Negotiation', specId: 'FEAT-010' },
  { id: 'inbox', label: 'Unified Comms Inbox', specId: 'FEAT-009' },
  { id: 'docs', label: 'RERA & KYC Vault', specId: 'FEAT-013' },
  { id: 'finance', label: 'Finance & GST Ledger', specId: 'FEAT-014' },
  { id: 'owner-listings', label: 'Owner Portal & KYC', specId: 'FEAT-007' },
  { id: 'org-branches', label: 'Org & Branches', specId: 'FEAT-002' },
  { id: 'iam-rbac', label: 'IAM & RBAC+ABAC', specId: 'FEAT-001' },
]

export const PERSONA_PROFILES: Record<DemoPersonaId, PersonaProfile> = {
  buyer: {
    id: 'buyer',
    label: 'Public Buyer / Tenant',
    roleTitle: 'Homebuyer (External)',
    tier: 'External',
    userName: 'Aarav Mehta',
    organizationName: 'Public Marketplace',
    branchName: 'Pan-India (BLR · BOM · PNQ · GGN)',
    basePath: '/marketplace',
    homeRoute: '/marketplace',
    defaultNav: 'marketplace',
    allowedNavs: ['marketplace', 'ai-matching'],
  },
  agent: {
    id: 'agent',
    label: 'Real Estate Agent',
    roleTitle: 'Senior Sales Agent',
    tier: 'Operational',
    userName: 'Priya Nair',
    organizationName: 'Apex Realty India',
    branchName: 'Bengaluru · Indiranagar Branch',
    basePath: '/agent',
    homeRoute: '/agent/crm',
    defaultNav: 'crm-pipeline',
    allowedNavs: [
      'crm-pipeline',
      'agent-pos',
      'visits',
      'deals',
      'inbox',
      'docs',
      'finance',
      'inventory',
      'marketplace',
    ],
  },
  owner: {
    id: 'owner',
    label: 'Property Owner / Seller',
    roleTitle: 'Verified Property Owner',
    tier: 'External',
    userName: 'Rajeshwari Kulkarni',
    organizationName: 'Apex Realty India',
    branchName: 'Pune · Koregaon Park',
    basePath: '/owner',
    homeRoute: '/owner/listings',
    defaultNav: 'owner-listings',
    allowedNavs: ['owner-listings', 'docs', 'marketplace'],
  },
  branch_admin: {
    id: 'branch_admin',
    label: 'Branch / Org Admin',
    roleTitle: 'Organization & Branch Admin',
    tier: 'Organization',
    userName: 'Vikramaditya Rao',
    organizationName: 'Apex Realty India',
    branchName: 'All 4 Metro Branches',
    basePath: '/admin',
    homeRoute: '/admin/branches',
    defaultNav: 'org-branches',
    allowedNavs: [
      'org-branches',
      'inventory',
      'crm-pipeline',
      'visits',
      'deals',
      'inbox',
      'docs',
      'finance',
      'iam-rbac',
      'marketplace',
    ],
  },
  super_admin: {
    id: 'super_admin',
    label: 'Super Admin',
    roleTitle: 'Platform Super Admin',
    tier: 'Platform',
    userName: 'Ananya Deshmukh',
    organizationName: 'eRealEstateMS Platform',
    branchName: 'Global Multi-Tenant Control',
    basePath: '/platform',
    homeRoute: '/platform/iam',
    defaultNav: 'iam-rbac',
    allowedNavs: [
      'iam-rbac',
      'org-branches',
      'inventory',
      'crm-pipeline',
      'ai-matching',
      'owner-listings',
      'marketplace',
    ],
  },
}

export function getRoleRouteForNav(
  persona: DemoPersonaId,
  navId: NavSectionId,
): string {
  if (navId === 'marketplace') return '/marketplace'
  const base = PERSONA_PROFILES[persona].basePath
  const segmentMap: Record<Exclude<NavSectionId, 'marketplace'>, string> = {
    'ai-matching': 'matches',
    inventory: 'inventory',
    'crm-pipeline': 'crm',
    'agent-pos': 'pos',
    visits: 'visits',
    deals: 'deals',
    inbox: 'inbox',
    docs: 'docs',
    finance: 'finance',
    'owner-listings': 'listings',
    'org-branches': persona === 'super_admin' ? 'orgs' : 'branches',
    'iam-rbac': 'iam',
  }
  return `${base}/${segmentMap[navId]}`
}
