import ApiClient from './client';

const usersApi = {
  getAll(params = {}) {
    return ApiClient.get('/users', params);
  },

  delete(id) {
    return ApiClient.delete(`/users/${id}`);
  },
};

export default usersApi;
