/**
 * MOCK ADMIN SERVICE - Placeholder pour nouvelle intégration backend
 * TODO: Remplacer par nouvelle implémentation avec nouvelle API
 */

// TODO: Intégrer nouveau service admin avec nouvelle architecture backend
export const createAdminService = (api) => ({
  async getDashboard() {
    console.warn('[TODO] adminService.getDashboard - À reconnecter avec nouvelle API backend');
    return {};
  },

  async getUsers(params = {}) {
    console.warn('[TODO] adminService.getUsers - À reconnecter avec nouvelle API backend');
    return [];
  },

  async blockUser(id, reason) {
    console.warn('[TODO] adminService.blockUser - À reconnecter avec nouvelle API backend');
    return { message: 'Mock block user' };
  },

  async unblockUser(id) {
    console.warn('[TODO] adminService.unblockUser - À reconnecter avec nouvelle API backend');
    return { message: 'Mock unblock user' };
  },

  async deleteUser(id) {
    console.warn('[TODO] adminService.deleteUser - À reconnecter avec nouvelle API backend');
    return { message: 'Mock delete user' };
  },

  async getOrders(params = {}) {
    console.warn('[TODO] adminService.getOrders - À reconnecter avec nouvelle API backend');
    return [];
  },

  async updateOrderStatus(id, status, reason) {
    console.warn('[TODO] adminService.updateOrderStatus - À reconnecter avec nouvelle API backend');
    return { message: 'Mock update order status' };
  },

  async getTransactions(params = {}) {
    console.warn('[TODO] adminService.getTransactions - À reconnecter avec nouvelle API backend');
    return [];
  },

  async getSystemStats(period = 'month') {
    console.warn('[TODO] adminService.getSystemStats - À reconnecter avec nouvelle API backend');
    return {};
  },
});
