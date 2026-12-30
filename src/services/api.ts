export class ApiError extends Error {
  readonly status: number
  readonly statusText: string

  constructor(status: number, statusText: string) {
    super(`HTTP ${status}${statusText ? ` ${statusText}` : ''}`)
    this.name = 'ApiError'
    this.status = status
    this.statusText = statusText
  }
}

type ApiRequestOptions = RequestInit & {
  json?: unknown
}

function resolveUrl(baseUrl: string, path: string): string {
  const endpoint = path.trim()
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(endpoint) || endpoint.includes('\\')) {
    throw new Error('API request path must be relative to the configured base URL')
  }

  return `${baseUrl.replace(/\/+$/, '')}/${endpoint.replace(/^\/+/, '')}`
}

export function createApiClient(baseUrl: string, fetcher: typeof fetch = fetch) {
  async function request(path: string, options: ApiRequestOptions = {}): Promise<Response> {
    const { json, ...init } = options
    const headers = new Headers(init.headers)

    if (!headers.has('Accept')) {
      headers.set('Accept', 'application/json')
    }

    if (json !== undefined) {
      if (init.body != null) {
        throw new Error('Provide either json or body, not both')
      }
      if (!headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json')
      }
      init.body = JSON.stringify(json)
    }

    const response = await fetcher(resolveUrl(baseUrl, path), { ...init, headers })

    if (!response.ok) {
      throw new ApiError(response.status, response.statusText)
    }

    return response
  }

  async function requestJson<T>(path: string, options?: ApiRequestOptions): Promise<T> {
    const response = await request(path, options)
    // T describes the expected shape at compile time; it does not validate server data.
    return (await response.json()) as T
  }

  return { request, requestJson }
}

const baseUrl = import.meta.env.VITE_API_BASE_URL?.trim() || '/api'

export const api = createApiClient(baseUrl)
