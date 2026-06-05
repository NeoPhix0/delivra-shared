/**
 * MOCK STORAGE - Placeholder pour nouvelle intégration backend
 * TODO: Remplacer par nouvelle implémentation avec nouvelle API
 */

// TODO: Intégrer nouvelle gestion de stockage avec nouvelle architecture backend
export class WebStorageAdapter {
  /**
   * Adapter pour localStorage (Web)
   * TODO: Reconnecter avec nouvelle API
   */
  async getToken() {
    console.warn('[TODO] WebStorageAdapter.getToken - À reconnecter avec nouvelle API');
    return localStorage.getItem('authToken');
  }

  async setToken(token) {
    console.warn('[TODO] WebStorageAdapter.setToken - À reconnecter avec nouvelle API');
    localStorage.setItem('authToken', token);
  }

  async clearToken() {
    console.warn('[TODO] WebStorageAdapter.clearToken - À reconnecter avec nouvelle API');
    localStorage.removeItem('authToken');
  }

  async getRefreshToken() {
    console.warn('[TODO] WebStorageAdapter.getRefreshToken - À reconnecter avec nouvelle API');
    return localStorage.getItem('refreshToken');
  }

  async setRefreshToken(token) {
    console.warn('[TODO] WebStorageAdapter.setRefreshToken - À reconnecter avec nouvelle API');
    localStorage.setItem('refreshToken', token);
  }

  async clearAuth() {
    console.warn('[TODO] WebStorageAdapter.clearAuth - À reconnecter avec nouvelle API');
    localStorage.removeItem('authToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userId');
  }

  async getUser() {
    console.warn('[TODO] WebStorageAdapter.getUser - À reconnecter avec nouvelle API');
    const user = {
      id: localStorage.getItem('userId'),
      role: localStorage.getItem('userRole'),
      full_name: localStorage.getItem('userName'),
      email: localStorage.getItem('userEmail'),
    };
    return user.id ? user : null;
  }

  async setUser(user) {
    console.warn('[TODO] WebStorageAdapter.setUser - À reconnecter avec nouvelle API');
    localStorage.setItem('userId', user.id);
    localStorage.setItem('userRole', user.role);
    localStorage.setItem('userName', user.full_name || user.email?.split('@')[0] || '');
    localStorage.setItem('userEmail', user.email || '');
    localStorage.setItem('isAuthenticated', 'true');
  }

  async setOnUnauthorizedCallback(callback) {
    this.onUnauthorized = callback;
  }
}

export class ReactNativeStorageAdapter {
  /**
   * Adapter pour AsyncStorage (React Native)
   * TODO: Reconnecter avec nouvelle API
   */
  constructor(asyncStorage) {
    this.storage = asyncStorage;
  }

  async getToken() {
    console.warn('[TODO] ReactNativeStorageAdapter.getToken - À reconnecter avec nouvelle API');
    return await this.storage.getItem('authToken');
  }

  async setToken(token) {
    console.warn('[TODO] ReactNativeStorageAdapter.setToken - À reconnecter avec nouvelle API');
    await this.storage.setItem('authToken', token);
  }

  async clearToken() {
    console.warn('[TODO] ReactNativeStorageAdapter.clearToken - À reconnecter avec nouvelle API');
    await this.storage.removeItem('authToken');
  }

  async getRefreshToken() {
    console.warn('[TODO] ReactNativeStorageAdapter.getRefreshToken - À reconnecter avec nouvelle API');
    return await this.storage.getItem('refreshToken');
  }

  async setRefreshToken(token) {
    console.warn('[TODO] ReactNativeStorageAdapter.setRefreshToken - À reconnecter avec nouvelle API');
    await this.storage.setItem('refreshToken', token);
  }

  async clearAuth() {
    console.warn('[TODO] ReactNativeStorageAdapter.clearAuth - À reconnecter avec nouvelle API');
    const keys = [
      'authToken',
      'refreshToken',
      'isAuthenticated',
      'userRole',
      'userName',
      'userEmail',
      'userId',
    ];
    await this.storage.multiRemove(keys);
  }

  async getUser() {
    console.warn('[TODO] ReactNativeStorageAdapter.getUser - À reconnecter avec nouvelle API');
    const userData = await Promise.all([
      this.storage.getItem('userId'),
      this.storage.getItem('userRole'),
      this.storage.getItem('userName'),
      this.storage.getItem('userEmail'),
    ]);

    const [id, role, full_name, email] = userData;
    if (!id) return null;

    return { id, role, full_name, email };
  }

  async setUser(user) {
    console.warn('[TODO] ReactNativeStorageAdapter.setUser - À reconnecter avec nouvelle API');
    await this.storage.multiSet([
      ['userId', user.id],
      ['userRole', user.role],
      ['userName', user.full_name || user.email?.split('@')[0] || ''],
      ['userEmail', user.email || ''],
      ['isAuthenticated', 'true'],
    ]);
  }

  async setOnUnauthorizedCallback(callback) {
    this.onUnauthorized = callback;
  }
}

export default WebStorageAdapter;