/**
 * MOCK SERVICE ZONE SERVICE - Placeholder pour nouvelle intégration backend
 * TODO: Remplacer par nouvelle implémentation avec nouvelle API
 */

// TODO: Intégrer nouveau service zones de service avec nouvelle architecture backend
export const createServiceZoneService = (api) => ({
  async getAllServiceZones() {
    console.warn('[TODO] serviceZoneService.getAllServiceZones - À reconnecter avec nouvelle API backend');
    return [];
  },

  async getServiceZoneById(id) {
    console.warn('[TODO] serviceZoneService.getServiceZoneById - À reconnecter avec nouvelle API backend');
    return null;
  },

  async checkPointInZone(zoneId, lat, lng) {
    console.warn('[TODO] serviceZoneService.checkPointInZone - À reconnecter avec nouvelle API backend');
    return { inZone: false };
  },
});
