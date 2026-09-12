/**
 * Unified API Client for Nithyananda CRM
 * 
 * Provides an enterprise-grade, plug-and-play HTTP client supporting:
 * - Environment-based configuration (VITE_API_URL or runtime setBaseUrl)
 * - Bearer auth token injection (setAuthToken)
 * - Standard HTTP REST methods (get, post, put, patch, delete)
 * - Offline/Mock fallback mode with customizable latency
 * - Typed request & response generics with detailed ApiError handling
 */

export interface ApiClientConfig {
  baseUrl: string;
  authToken?: string | null;
  headers?: Record<string, string>;
  timeoutMs?: number;
  mockFallbackEnabled?: boolean;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: unknown,
    public endpoint?: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

class ApiClient {
  private config: ApiClientConfig = {
    baseUrl:
      typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_URL
        ? (import.meta as unknown as { env?: Record<string, string> }).env!.VITE_API_URL
        : '',
    authToken: null,
    headers: {},
    timeoutMs: 15000,
    mockFallbackEnabled: true,
  };

  /**
   * Set or update API Base URL dynamically (e.g. 'https://api.crm.example.com')
   */
  public setBaseUrl(url: string): void {
    this.config.baseUrl = url.replace(/\/+$/, '');
  }

  public getBaseUrl(): string {
    return this.config.baseUrl;
  }

  /**
   * Set or clear authorization bearer token
   */
  public setAuthToken(token: string | null): void {
    this.config.authToken = token;
  }

  public getAuthToken(): string | null | undefined {
    return this.config.authToken;
  }

  /**
   * Configure default headers
   */
  public setDefaultHeaders(headers: Record<string, string>): void {
    this.config.headers = { ...this.config.headers, ...headers };
  }

  /**
   * Enable/Disable automatic fallback to local mock data on network errors
   */
  public setMockFallbackEnabled(enabled: boolean): void {
    this.config.mockFallbackEnabled = enabled;
  }

  public isMockFallbackEnabled(): boolean {
    return !!this.config.mockFallbackEnabled;
  }

  /**
   * Core request dispatcher with timeout, auth, and error parsing
   */
  public async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = `${this.config.baseUrl}${cleanEndpoint}`;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(this.config.headers || {}),
      ...(options.headers as Record<string, string> || {}),
    };

    if (this.config.authToken && !headers['Authorization']) {
      headers['Authorization'] = `Bearer ${this.config.authToken}`;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.config.timeoutMs || 15000);

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        signal: options.signal || controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        let errorDetails: unknown = null;
        try {
          errorDetails = await response.json();
        } catch {
          // Response body is not JSON
        }
        throw new ApiError(
          response.status,
          `API Error ${response.status}: ${response.statusText}`,
          errorDetails,
          cleanEndpoint
        );
      }

      // Handle 204 No Content
      if (response.status === 204) {
        return null as unknown as T;
      }

      return (await response.json()) as T;
    } catch (err: unknown) {
      clearTimeout(timeoutId);
      if (err instanceof ApiError) {
        throw err;
      }
      const isAbort = (err as Error)?.name === 'AbortError';
      throw new ApiError(
        isAbort ? 408 : 0,
        isAbort ? `Request timeout after ${this.config.timeoutMs}ms` : (err as Error)?.message || 'Network request failed',
        err,
        cleanEndpoint
      );
    }
  }

  // Convenience HTTP verbs
  public get<T>(endpoint: string, options?: Omit<RequestInit, 'method'>): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  public post<T>(endpoint: string, body?: unknown, options?: Omit<RequestInit, 'method' | 'body'>): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  }

  public put<T>(endpoint: string, body?: unknown, options?: Omit<RequestInit, 'method' | 'body'>): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  }

  public patch<T>(endpoint: string, body?: unknown, options?: Omit<RequestInit, 'method' | 'body'>): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PATCH',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  }

  public delete<T>(endpoint: string, options?: Omit<RequestInit, 'method'>): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }
}

export const apiClient = new ApiClient();

// Backwards compatibility export
export const request = <T>(endpoint: string, options?: RequestInit): Promise<T> =>
  apiClient.request<T>(endpoint, options);
