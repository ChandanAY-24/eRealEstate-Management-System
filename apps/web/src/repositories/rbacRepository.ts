export type RoleTier = 'Platform' | 'Organization' | 'Operational' | 'External'

export interface AuthSessionContext {
  userId: string
  email: string
  fullName: string
  organizationId: string
  branchId: string | null
  roleTitle: string
  tier: RoleTier
  mfaVerified: boolean
}

export interface ResourceAccessRequest {
  organizationId: string
  branchId?: string | null
  action: 'read' | 'write' | 'admin'
}

export interface AccessDecision {
  allowed: boolean
  statusCode: 200 | 403
  reason: string
}

export interface BranchRecord {
  id: string
  organizationId: string
  name: string
  city: string
}

export interface OrganizationConfig {
  id: string
  name: string
  reraRegistrationNo: string
  operatingHours: string
  subscriptionTier: string
}

const CITY_BRANCH_CODES: Record<string, string> = {
  bengaluru: 'BLR',
  bangalore: 'BLR',
  mumbai: 'BOM',
  pune: 'PNQ',
  gurugram: 'GGN',
  hyderabad: 'HYD',
  chennai: 'MAA',
  kolkata: 'CCU',
  delhi: 'DEL',
}

export function authorizeResourceAccess(
  session: AuthSessionContext,
  resource: ResourceAccessRequest,
): AccessDecision {
  if (session.tier === 'Platform') {
    return {
      allowed: true,
      statusCode: 200,
      reason: 'Platform tier global governance access granted.',
    }
  }

  if (session.organizationId !== resource.organizationId) {
    return {
      allowed: false,
      statusCode: 403,
      reason: `BOLA / Tenant isolation denied: ${session.organizationId} cannot access ${resource.organizationId}.`,
    }
  }

  if (
    session.tier === 'Operational' &&
    resource.branchId &&
    session.branchId &&
    session.branchId !== resource.branchId &&
    resource.action !== 'read'
  ) {
    return {
      allowed: false,
      statusCode: 403,
      reason: `Branch ABAC denied: ${session.branchId} cannot mutate ${resource.branchId}.`,
    }
  }

  return {
    allowed: true,
    statusCode: 200,
    reason: `Authorized within ${session.organizationId}.`,
  }
}

export function requireMfaForSensitiveAction(session: AuthSessionContext): {
  allowed: boolean
  code: 'OK' | 'MFA_REQUIRED'
  message: string
} {
  const privileged =
    session.tier === 'Platform' || session.tier === 'Organization'
  if (privileged && !session.mfaVerified) {
    return {
      allowed: false,
      code: 'MFA_REQUIRED',
      message: `${session.tier} tier requires MFA verification before accessing sensitive tenant or financial controls.`,
    }
  }
  return {
    allowed: true,
    code: 'OK',
    message: 'MFA check satisfied.',
  }
}

export function createBranchRecord(
  input: { organizationId: string; name: string; city: string },
  existing: BranchRecord[],
):
  | { ok: true; branch: BranchRecord }
  | { ok: false; error: string } {
  if (!input.name.trim() || !input.city.trim()) {
    return { ok: false, error: 'Branch name and city are required.' }
  }

  const normalizedCity = input.city.trim().toLowerCase()
  const code =
    CITY_BRANCH_CODES[normalizedCity] ??
    input.city.trim().slice(0, 3).toUpperCase()
  const existingIds = new Set(existing.map((b) => b.id))
  let seq = 1
  while (existingIds.has(`BR-${code}-${String(seq).padStart(2, '0')}`)) {
    seq += 1
  }

  return {
    ok: true,
    branch: {
      id: `BR-${code}-${String(seq).padStart(2, '0')}`,
      organizationId: input.organizationId,
      name: input.name.trim(),
      city: input.city.trim(),
    },
  }
}

export function updateOrganizationConfig(
  current: OrganizationConfig,
  patch: Partial<Pick<OrganizationConfig, 'name' | 'reraRegistrationNo' | 'operatingHours'>>,
):
  | { ok: true; organization: OrganizationConfig }
  | { ok: false; error: string } {
  const nextName = patch.name?.trim() ?? current.name
  const nextRera = patch.reraRegistrationNo?.trim() ?? current.reraRegistrationNo
  const nextHours = patch.operatingHours?.trim() ?? current.operatingHours

  if (!nextName || !nextRera) {
    return {
      ok: false,
      error: 'Organization name and RERA registration number are required.',
    }
  }

  return {
    ok: true,
    organization: {
      ...current,
      name: nextName,
      reraRegistrationNo: nextRera,
      operatingHours: nextHours,
    },
  }
}
