/**
 * MOCK BLOG SERVICE - Placeholder pour nouvelle intégration backend
 * TODO: Remplacer par nouvelle implémentation avec nouvelle API
 */

// TODO: Intégrer nouveau service blog avec nouvelle architecture backend
export const createBlogService = (api) => ({
  async getAllPosts() {
    console.warn('[TODO] blogService.getAllPosts - À reconnecter avec nouvelle API backend');
    return [];
  },

  async createPost(data) {
    console.warn('[TODO] blogService.createPost - À reconnecter avec nouvelle API backend');
    return { id: 'mock-post-id' };
  },

  async updatePost(id, data) {
    console.warn('[TODO] blogService.updatePost - À reconnecter avec nouvelle API backend');
    return { id };
  },

  async deletePost(id) {
    console.warn('[TODO] blogService.deletePost - À reconnecter avec nouvelle API backend');
    return { message: 'Mock delete post' };
  },
});
