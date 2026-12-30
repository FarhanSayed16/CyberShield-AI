function trimSlash(value: string): string {
  return value.replace(/\/$/, '')
}

function pageIsPublicHost(): boolean {
  if (typeof window === 'undefined') return false
  const host = window.location.hostname
  return host !== 'localhost' && host !== '127.0.0.1'
}

function usableConfiguredUrl(value: string): string {
  const configured = trimSlash(value)
  if (!configured) return ''
  if (pageIsPublicHost() && /localhost|127\.0\.0\.1/.test(configured)) return ''
  return configured
}

/** Dashboard API origin. Production with no VITE_API_URL uses this same host. */
export function getApiBaseUrl(): string {
  const configured = usableConfiguredUrl(import.meta.env.VITE_API_URL || '')
  if (configured) return configured
  if (import.meta.env.PROD && typeof window !== 'undefined') {
    return window.location.origin
  }
  return 'http://localhost:8000'
}

/** Threat WebSocket URL. Production with no VITE_WS_URL uses this same host. */
export function getWsBaseUrl(): string {
  const configured = usableConfiguredUrl(import.meta.env.VITE_WS_URL || '')
  if (configured) return configured
  if (import.meta.env.PROD && typeof window !== 'undefined') {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    return `${protocol}//${window.location.host}/api/ws/threats`
  }
  return 'ws://localhost:8000/api/ws/threats'
}

export function apiLooksUnconfiguredForThisHost(): boolean {
  if (typeof window === 'undefined') return false
  const pageHost = window.location.hostname
  const pageIsLocal = pageHost === 'localhost' || pageHost === '127.0.0.1'
  if (pageIsLocal) return false
  const apiBase = getApiBaseUrl()
  return /localhost|127\.0\.0\.1/.test(apiBase)
}
