/**
 * MOCK API - Placeholder pour nouvelle intégration backend
 * TODO: Remplacer par nouvelle implémentation avec nouvelle API
 */

// TODO: Intégrer nouvelle instance API avec nouvelle architecture backend
export const createApiInstance = (baseURL, storageAdapter) => {
  console.warn('[TODO] createApiInstance - À reconnecter avec nouvelle API backend');
  
  // Mock implementation - retourne un objet vide
  return {
    get: () => Promise.resolve({}),
    post: () => Promise.resolve({}),
    put: () => Promise.resolve({}),
    patch: () => Promise.resolve({}),
    delete: () => Promise.resolve({}),
  };
};
