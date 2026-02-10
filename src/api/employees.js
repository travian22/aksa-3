import ApiClient from './client';
import { API_BASE_URL } from './config';

const employeesApi = {
  getAll(params = {}) {
    return ApiClient.get('/employees', params);
  },

  getById(id) {
    return ApiClient.get(`/employees/${id}`);
  },

  create(formData) {
    // formData is already a FormData instance
    return ApiClient.post('/employees', formData);
  },

  update(id, formData) {
    // Use POST (not PUT) because of multipart/form-data
    return ApiClient.post(`/employees/${id}`, formData);
  },

  delete(id) {
    return ApiClient.delete(`/employees/${id}`);
  },

  bulkDelete(ids) {
    return ApiClient.post('/employees/bulk-delete', { ids });
  },

  getSummary() {
    return ApiClient.get('/employees/summary');
  },

  async exportCSV(params = {}) {
    const token = ApiClient.getToken();
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        query.append(key, value);
      }
    });
    const qs = query.toString();
    const url = `${API_BASE_URL}/employees/export${qs ? `?${qs}` : ''}`;

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error('Export failed');

    const blob = await res.blob();
    const blobUrl = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = 'employees.csv';
    a.click();
    window.URL.revokeObjectURL(blobUrl);
  },
};

export default employeesApi;
