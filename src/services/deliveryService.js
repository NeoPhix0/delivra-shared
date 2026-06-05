/**
 * MOCK DELIVERY SERVICE - Placeholder pour nouvelle intégration backend
 * TODO: Remplacer par nouvelle implémentation avec nouvelle API
 */

// TODO: Intégrer nouveau service de livraisons avec nouvelle architecture backend
export const createDeliveryService = (api) => ({
  async getMyDeliveries(params = {}) {
    console.warn('[TODO] deliveryService.getMyDeliveries - À reconnecter avec nouvelle API backend');
    return [];
  },

  async getDeliveryById(id) {
    console.warn('[TODO] deliveryService.getDeliveryById - À reconnecter avec nouvelle API backend');
    return null;
  },

  async createDelivery(deliveryData) {
    console.warn('[TODO] deliveryService.createDelivery - À reconnecter avec nouvelle API backend');
    return { id: 'mock-delivery-id' };
  },

  async uploadDeliveryImage(file) {
    console.warn('[TODO] deliveryService.uploadDeliveryImage - À reconnecter avec nouvelle API backend');
    return { url: 'mock-image-url' };
  },

  async updateDelivery(id, deliveryData) {
    console.warn('[TODO] deliveryService.updateDelivery - À reconnecter avec nouvelle API backend');
    return { id };
  },

  async cancelDelivery(id) {
    console.warn('[TODO] deliveryService.cancelDelivery - À reconnecter avec nouvelle API backend');
    return { message: 'Mock cancel delivery' };
  },

  async assignDriver(deliveryId, driverId) {
    console.warn('[TODO] deliveryService.assignDriver - À reconnecter avec nouvelle API backend');
    return { message: 'Mock assign driver' };
  },

  async getAvailableDrivers(params = {}) {
    console.warn('[TODO] deliveryService.getAvailableDrivers - À reconnecter avec nouvelle API backend');
    return [];
  },

  async getDriverProfile(userId) {
    console.warn('[TODO] deliveryService.getDriverProfile - À reconnecter avec nouvelle API backend');
    return null;
  },

  async getDeliveryHistory() {
    console.warn('[TODO] deliveryService.getDeliveryHistory - À reconnecter avec nouvelle API backend');
    return [];
  },
});
