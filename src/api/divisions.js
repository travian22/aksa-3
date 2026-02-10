import ApiClient from './client';

const divisionsApi = {
  getAll(params = {}) {
    return ApiClient.get('/divisions', params);
  },

  getById(id) {
    return ApiClient.get(`/divisions/${id}`);
  },

  create(data) {
    return ApiClient.post('/divisions', data);
  },

  update(id, data) {
    return ApiClient.put(`/divisions/${id}`, data);
  },

  delete(id) {
    return ApiClient.delete(`/divisions/${id}`);
  },
};

export default divisionsApi;
