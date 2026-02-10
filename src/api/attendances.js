import ApiClient from './client';

const attendancesApi = {
  getAll(params = {}) {
    return ApiClient.get('/attendances', params);
  },

  getById(id) {
    return ApiClient.get(`/attendances/${id}`);
  },

  create(data) {
    return ApiClient.post('/attendances', data);
  },

  update(id, data) {
    return ApiClient.put(`/attendances/${id}`, data);
  },

  delete(id) {
    return ApiClient.delete(`/attendances/${id}`);
  },

  getSummary(params) {
    return ApiClient.get('/attendances/summary', params);
  },
};

export default attendancesApi;
