import { apiUrl } from './env';

const TIMEOUT_MS = 15_000;

export class ApiError extends Error {
  constructor(
    message: string,
    /** Código HTTP; 0 quando não houve resposta do servidor. */
    readonly status: number,
    readonly body?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

let authToken: string | null = null;

/** Chame após o login (e com null no logout) para autenticar as requisições. */
export function setAuthToken(token: string | null) {
  authToken = token;
}

type QueryParams = Record<string, string | number | boolean | undefined>;

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  params?: QueryParams;
  body?: unknown;
  signal?: AbortSignal;
}

function buildUrl(path: string, params: QueryParams = {}) {
  const query = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&');
  return `${apiUrl}${path}${query ? `?${query}` : ''}`;
}

function parseBody(text: string): unknown {
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  if (!apiUrl) throw new ApiError('EXPO_PUBLIC_API_URL não está configurada.', 0);

  const { method = 'GET', params, body, signal } = options;
  const controller = new AbortController();
  const abort = () => controller.abort();
  const timeout = setTimeout(abort, TIMEOUT_MS);
  if (signal?.aborted) abort();
  signal?.addEventListener('abort', abort);

  try {
    const response = await fetch(buildUrl(path, params), {
      method,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
        ...(authToken && { Authorization: `Bearer ${authToken}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
    const data = parseBody(await response.text());
    if (!response.ok) {
      throw new ApiError(`Erro ${response.status} em ${method} ${path}`, response.status, data);
    }
    return data as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError('Não foi possível falar com o servidor.', 0, error);
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener('abort', abort);
  }
}
