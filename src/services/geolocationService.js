/**
 * MOCK GEOLOCATION SERVICE - Placeholder pour nouvelle intégration backend
 * TODO: Remplacer par nouvelle implémentation avec nouvelle API
 */

// TODO: Intégrer nouveau service géolocalisation avec nouvelle architecture backend
export const createGeolocationService = (api) => ({
  async geocodeAddress(address) {
    console.warn('[TODO] geolocationService.geocodeAddress - À reconnecter avec nouvelle API backend');
    return { lat: 0, lng: 0 };
  },

  async reverseGeocode(lat, lng) {
    console.warn('[TODO] geolocationService.reverseGeocode - À reconnecter avec nouvelle API backend');
    return { address: 'Mock address' };
  },

  async calculateDistance(origin, destination) {
    console.warn('[TODO] geolocationService.calculateDistance - À reconnecter avec nouvelle API backend');
    return { distance: 0, unit: 'km' };
  },

  async estimateDeliveryTime(origin, destination) {
    console.warn('[TODO] geolocationService.estimateDeliveryTime - À reconnecter avec nouvelle API backend');
    return { estimatedTime: 0, unit: 'min' };
  },
});
