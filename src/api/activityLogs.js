import ApiClient from './client';

const activityLogsApi = {
  getAll(params = {}) {
    return ApiClient.get('/activity-logs', params);
  },
};

export default activityLogsApi;
