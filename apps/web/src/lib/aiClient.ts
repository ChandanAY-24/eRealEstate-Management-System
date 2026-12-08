const env =
  (import.meta as { env?: Record<string, string | undefined> }).env ?? {}

export const aiServiceBaseUrl = (env.VITE_AI_API_URL ?? '').replace(/\/+$/, '')
export const isAiServiceConfigured = Boolean(aiServiceBaseUrl)

/**
 * Calls the isolated FastAPI AI service (M06, M16, M17, M18, M19).
 * Returns `null` when `VITE_AI_API_URL` is unset or the service is unreachable,
 * allowing callers to fall back to deterministic local Stage A logic.
 */
export async function postAiEndpoint<TReq, TRes>(
  path: string,
  payload: TReq,
  timeoutMs = 4000,
): Promise<TRes | null> {
  if (!aiServiceBaseUrl || typeof fetch !== 'function') {
    return null
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(`${aiServiceBaseUrl}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    if (!res.ok) return null
    return (await res.json()) as TRes
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}
