import { POLLING_CONFIG } from '@/constants/config'

export interface FetchOptions extends RequestInit {
  timeout?: number
  retries?: number
}

interface FetchError extends Error {
  status?: number
  response?: Response
}

export class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  async fetch<T>(
    endpoint: string,
    options: FetchOptions = {}
  ): Promise<T> {
    const {
      timeout = POLLING_CONFIG.timeout,
      retries = POLLING_CONFIG.retries,
      ...fetchOptions
    } = options

    const url = `${this.baseUrl}${endpoint}`
    let lastError: FetchError | null = null

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), timeout)

        const response = await fetch(url, {
          ...fetchOptions,
          signal: controller.signal,
        })

        clearTimeout(timeoutId)

        if (!response.ok) {
          const error = new Error(`HTTP ${response.status}: ${response.statusText}`) as FetchError
          error.status = response.status
          error.response = response
          throw error
        }

        return await response.json()
      } catch (error) {
        lastError = error as FetchError

        if (attempt < retries) {
          // Exponential backoff: 100ms, 200ms, 400ms, etc.
          const delay = 100 * Math.pow(2, attempt)
          await new Promise(resolve => setTimeout(resolve, delay))
        }
      }
    }

    throw lastError || new Error('Unknown fetch error')
  }

  async get<T>(endpoint: string, options?: FetchOptions): Promise<T> {
    return this.fetch<T>(endpoint, { ...options, method: 'GET' })
  }

  async post<T>(
    endpoint: string,
    body?: unknown,
    options?: FetchOptions
  ): Promise<T> {
    return this.fetch<T>(endpoint, {
      ...options,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  }
}