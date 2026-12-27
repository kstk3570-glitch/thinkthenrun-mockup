// Live paper state must be refreshed on every poll, including through caching proxies.
export function fetchPaperLive(path: string, options: RequestInit = {}): Promise<Response> {
  const separator = path.includes('?') ? '&' : '?'
  return fetch(path + separator + '_ts=' + Date.now(), { ...options, cache: 'no-store' })
}
