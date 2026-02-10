import { API_BASE_URL } from './config';

/**
 * Base API client with auth token handling
 */
class ApiClient {
  static getToken() {
    try {
      const stored = localStorage.getItem('auth_token');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }

  static setToken(token) {
    localStorage.setItem('auth_token', JSON.stringify(token));
  }

  static removeToken() {
    localStorage.removeItem('auth_token');
  }

  static async request(endpoint, options = {}) {
    const token = this.getToken();
    const headers = { ...options.headers };

    // Always request JSON responses
    headers['Accept'] = 'application/json';

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Don't set Content-Type for FormData (browser handles boundary)
    if (!(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }

    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    // Handle CSV/blob responses
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('text/csv')) {
      if (!res.ok) throw new Error('Export failed');
      return res;
    }

    const data = await res.json();

    if (!res.ok) {
      // 401 - Unauthenticated
      if (res.status === 401) {
        this.removeToken();
        localStorage.removeItem('auth_user');
        window.location.href = '/login';
        throw new Error(data.message || 'Unauthenticated');
      }

      // 422 - Validation errors
      if (res.status === 422 && data.errors) {
        const error = new Error(data.message || 'Validation failed');
        error.errors = data.errors;
        error.status = 422;
        throw error;
      }

      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  }

  static get(endpoint, params = {}) {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        query.append(key, value);
      }
    });
    const qs = query.toString();
    return this.request(`${endpoint}${qs ? `?${qs}` : ''}`);
  }

  static post(endpoint, body) {
    return this.request(endpoint, {
      method: 'POST',
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  }

  static put(endpoint, body) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  static delete(endpoint, body) {
    return this.request(endpoint, {
      method: 'DELETE',
      body: body ? JSON.stringify(body) : undefined,
      headers: body ? { 'Content-Type': 'application/json' } : {},
    });
  }
}

export default ApiClient;
