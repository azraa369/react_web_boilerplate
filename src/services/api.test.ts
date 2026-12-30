import { describe, expect, it, vi } from 'vitest'
import { ApiError, createApiClient } from './api'

describe('API client', () => {
  it('joins the base URL and path and parses a successful JSON response', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify([{ id: 1 }]), { status: 200 }),
    )
    const client = createApiClient('https://example.test/api/', fetcher)

    await expect(client.requestJson<{ id: number }[]>('/items')).resolves.toEqual([{ id: 1 }])
    expect(fetcher).toHaveBeenCalledWith(
      'https://example.test/api/items',
      expect.objectContaining({ headers: expect.any(Headers) }),
    )
    expect(new Headers(fetcher.mock.calls[0][1]?.headers).get('Accept')).toBe('application/json')
  })

  it('serializes JSON request data and preserves caller headers', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 204 }))
    const client = createApiClient('/api', fetcher)

    const response = await client.request('items', {
      method: 'POST',
      headers: { 'X-Request-ID': 'test-request' },
      json: { title: 'Example' },
    })

    expect(response.status).toBe(204)
    const [url, options] = fetcher.mock.calls[0]
    expect(url).toBe('/api/items')
    expect(options?.method).toBe('POST')
    expect(options?.body).toBe('{"title":"Example"}')
    const headers = new Headers(options?.headers)
    expect(headers.get('Content-Type')).toBe('application/json')
    expect(headers.get('X-Request-ID')).toBe('test-request')
  })

  it('reports unsuccessful HTTP status codes as ApiError', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(null, { status: 422, statusText: 'Unprocessable Entity' }),
    )
    const client = createApiClient('/api', fetcher)

    await expect(client.request('items')).rejects.toBeInstanceOf(ApiError)
    await expect(client.request('items')).rejects.toMatchObject({ status: 422 })
  })

  it('preserves network errors and cancellation', async () => {
    const networkError = new TypeError('Network failed')
    const abortError = new DOMException('Cancelled', 'AbortError')
    const fetcher = vi.fn<typeof fetch>()
      .mockRejectedValueOnce(networkError)
      .mockRejectedValueOnce(abortError)
    const client = createApiClient('/api', fetcher)
    const controller = new AbortController()

    await expect(client.request('items')).rejects.toBe(networkError)
    controller.abort()
    await expect(client.request('items', { signal: controller.signal })).rejects.toBe(abortError)
    expect(fetcher.mock.calls[1][1]?.signal).toBe(controller.signal)
  })

  it('rejects absolute endpoint URLs and conflicting request bodies', async () => {
    const fetcher = vi.fn<typeof fetch>()
    const client = createApiClient('/api', fetcher)

    await expect(client.request('https://example.test/items')).rejects.toThrow('relative')
    await expect(client.request('items', { body: 'data', json: {} })).rejects.toThrow('either json or body')
    expect(fetcher).not.toHaveBeenCalled()
  })
})
