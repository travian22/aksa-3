import ApiClient from './client';

const profileApi = {
  getProfile() {
    return ApiClient.get('/profile');
  },

  updateProfile(data) {
    return ApiClient.put('/profile', data);
  },

  changePassword(data) {
    return ApiClient.put('/profile/password', data);
  },
};

export default profileApi;
