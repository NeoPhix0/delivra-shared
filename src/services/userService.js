/**
 * MOCK USER SERVICE - Placeholder pour nouvelle intégration backend
 * TODO: Remplacer par nouvelle implémentation avec nouvelle API
 */

// TODO: Intégrer nouveau service utilisateurs avec nouvelle architecture backend
export const createUserService = (api) => ({
  async getProfile() {
    console.warn('[TODO] userService.getProfile - À reconnecter avec nouvelle API backend');
    return null;
  },

  async updateProfile(userData) {
    console.warn('[TODO] userService.updateProfile - À reconnecter avec nouvelle API backend');
    return { message: 'Mock update profile' };
  },

  async uploadProfilePicture(formData) {
    console.warn('[TODO] userService.uploadProfilePicture - À reconnecter avec nouvelle API backend');
    return { url: 'mock-profile-picture-url' };
  },

  async changePassword(passwordData) {
    console.warn('[TODO] userService.changePassword - À reconnecter avec nouvelle API backend');
    return { message: 'Mock change password' };
  },

  async deleteAccount(password) {
    console.warn('[TODO] userService.deleteAccount - À reconnecter avec nouvelle API backend');
    return { message: 'Mock delete account' };
  },
});
