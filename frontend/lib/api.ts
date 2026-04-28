// ============================================================
// 커스터마이즈 영역: 리소스 타입과 API 메서드를 도메인에 맞게 바꾸세요.
// ============================================================

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || 'Request failed');
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

// --- 도메인 타입 ---

export interface Item {
  id: number;
  title: string;
  description: string;
  author_id: number;
  author_name: string;
  created_at: string;
  updated_at: string;
}

export interface ItemInput {
  title: string;
  description: string;
}

// --- API 클라이언트 ---

export const api = {
  auth: {
    register: (data: { email: string; password: string; name: string }) =>
      request<{ token: string; user: { id: number; email: string; name: string } }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    login: (data: { email: string; password: string }) =>
      request<{ token: string; user: { id: number; email: string; name: string } }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    me: () => request<{ id: number; email: string; name: string; created_at: string }>('/auth/me'),
  },
  items: {
    list: (params?: { search?: string; page?: number }) => {
      const qs = new URLSearchParams(params as Record<string, string>).toString();
      return request<{ items: Item[]; total: number; page: number; limit: number }>(
        `/items${qs ? `?${qs}` : ''}`
      );
    },
    get: (id: number | string) => request<Item>(`/items/${id}`),
    create: (data: ItemInput) =>
      request<Item>('/items', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: number | string, data: Partial<ItemInput>) =>
      request<void>(`/items/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: number | string) =>
      request<void>(`/items/${id}`, { method: 'DELETE' }),
  },
};
