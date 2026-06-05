/**
 * MOCK CATEGORY SERVICE - Placeholder pour nouvelle intégration backend
 * TODO: Remplacer par nouvelle implémentation avec nouvelle API
 */

// TODO: Intégrer nouveau service catégories avec nouvelle architecture backend
export const createCategoryService = (api) => ({
  async getAllCategories() {
    console.warn('[TODO] categoryService.getAllCategories - À reconnecter avec nouvelle API backend');
    return [];
  },

  async getCategoryById(id) {
    console.warn('[TODO] categoryService.getCategoryById - À reconnecter avec nouvelle API backend');
    return null;
  },

  async getPopularCategories() {
    console.warn('[TODO] categoryService.getPopularCategories - À reconnecter avec nouvelle API backend');
    return [];
  },

  async createCategory(data) {
    console.warn('[TODO] categoryService.createCategory - À reconnecter avec nouvelle API backend');
    return { id: 'mock-category-id' };
  },

  async updateCategory(id, data) {
    console.warn('[TODO] categoryService.updateCategory - À reconnecter avec nouvelle API backend');
    return { id };
  },

  async deleteCategory(id) {
    console.warn('[TODO] categoryService.deleteCategory - À reconnecter avec nouvelle API backend');
    return { message: 'Mock delete category' };
  },
});
