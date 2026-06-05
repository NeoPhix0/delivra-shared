/**
 * MOCK DRIVER SERVICE - Placeholder pour nouvelle intégration backend
 * TODO: Remplacer par nouvelle implémentation avec nouvelle API
 */

// TODO: Intégrer nouveau service chauffeurs avec nouvelle architecture backend
export const createDriverService = (api) => ({
  async getProfile() {
    console.warn('[TODO] driverService.getProfile - À reconnecter avec nouvelle API backend');
    return null;
  },

  async updateProfile(profileData) {
    console.warn('[TODO] driverService.updateProfile - À reconnecter avec nouvelle API backend');
    return { message: 'Mock update profile' };
  },

  async updateOnlineStatus(isOnline) {
    console.warn('[TODO] driverService.updateOnlineStatus - À reconnecter avec nouvelle API backend');
    return { message: 'Mock update online status' };
  },

  async updateLocation(lat, lng) {
    console.warn('[TODO] driverService.updateLocation - À reconnecter avec nouvelle API backend');
    return { message: 'Mock update location' };
  },

  async getAvailableDeliveries() {
    console.warn('[TODO] driverService.getAvailableDeliveries - À reconnecter avec nouvelle API backend');
    return [];
  },

  async acceptDelivery(deliveryId) {
    console.warn('[TODO] driverService.acceptDelivery - À reconnecter avec nouvelle API backend');
    return { message: 'Mock accept delivery' };
  },

  async rejectDelivery(deliveryId) {
    console.warn('[TODO] driverService.rejectDelivery - À reconnecter avec nouvelle API backend');
    return { message: 'Mock reject delivery' };
  },

  async getMyDeliveries(params = {}) {
    console.warn('[TODO] driverService.getMyDeliveries - À reconnecter avec nouvelle API backend');
    return [];
  },

  async updateDeliveryStatus(deliveryId, status) {
    console.warn('[TODO] driverService.updateDeliveryStatus - À reconnecter avec nouvelle API backend');
    return { message: 'Mock update delivery status' };
  },

  async getEarnings(params = {}) {
    console.warn('[TODO] driverService.getEarnings - À reconnecter avec nouvelle API backend');
    return [];
  },

  async getEarningsStats() {
    console.warn('[TODO] driverService.getEarningsStats - À reconnecter avec nouvelle API backend');
    return { total: 0, count: 0 };
  },
});
