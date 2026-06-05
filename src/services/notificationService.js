/**
 * MOCK NOTIFICATION SERVICE - Placeholder pour nouvelle intégration backend
 * TODO: Remplacer par nouvelle implémentation avec nouvelle API
 */

// TODO: Intégrer nouveau service notifications avec nouvelle architecture backend
export const createNotificationService = (api) => ({
  async getUserNotifications() {
    console.warn('[TODO] notificationService.getUserNotifications - À reconnecter avec nouvelle API backend');
    return [];
  },

  async markNotificationAsRead(id) {
    console.warn('[TODO] notificationService.markNotificationAsRead - À reconnecter avec nouvelle API backend');
    return { message: 'Mock mark as read' };
  },

  async markAllNotificationsAsRead() {
    console.warn('[TODO] notificationService.markAllNotificationsAsRead - À reconnecter avec nouvelle API backend');
    return { message: 'Mock mark all as read' };
  },

  async deleteNotification(id) {
    console.warn('[TODO] notificationService.deleteNotification - À reconnecter avec nouvelle API backend');
    return { message: 'Mock delete notification' };
  },

  async getUnreadCount() {
    console.warn('[TODO] notificationService.getUnreadCount - À reconnecter avec nouvelle API backend');
    return 0;
  },
});
