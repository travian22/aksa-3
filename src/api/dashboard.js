import ApiClient from './client';

const dashboardApi = {
  getStats() {
    return ApiClient.get('/dashboard');
  },
};

export default dashboardApi;
