import ApiClient from './client';

const authApi = {
  login(username, password) {
    return ApiClient.post('/login', { username, password });
  },

  register(data) {
    return ApiClient.post('/register', data);
  },

  logout() {
    return ApiClient.post('/logout');
  },
};

export default authApi;
