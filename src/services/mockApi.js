import { SERVICE_CATEGORIES } from '@/data/categories';
import { MOCK_PROVIDERS } from '@/data/providers';

/**
 * Centralized mock service layer ready for future REST/GraphQL integration.
 * All operations return clean synchronous/resolved data from centralized mock stores.
 */
export const mockApi = {
  getCategories() {
    return SERVICE_CATEGORIES.filter((cat) => cat.active);
  },

  getCategoryBySlug(slug) {
    return SERVICE_CATEGORIES.find((cat) => cat.slug === slug) || null;
  },

  getProviders(filters = {}) {
    let result = [...MOCK_PROVIDERS];
    if (filters.categoryId) {
      result = result.filter((p) => p.categoryId === filters.categoryId);
    }
    if (filters.verifiedOnly) {
      result = result.filter((p) => p.verificationStatus === 'verified');
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }
    return result;
  },

  getProviderById(providerId) {
    return MOCK_PROVIDERS.find((p) => p.id === providerId) || null;
  },

  getServices() {
    return SERVICE_CATEGORIES.flatMap((category) =>
      category.subServices.map((sub, index) => ({
        id: `${category.id}-svc-${index + 1}`,
        name: sub,
        categoryId: category.id,
        categoryName: category.name,
        categorySlug: category.slug,
        pricingModel: 'Starting from',
        startingPrice: 499 + index * 250,
        active: true,
      })),
    );
  },

  searchGlobal(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) {
      return { categories: [], providers: [], services: [] };
    }
    const categories = SERVICE_CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q),
    ).slice(0, 4);

    const providers = MOCK_PROVIDERS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q),
    ).slice(0, 4);

    const services = this.getServices()
      .filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.categoryName.toLowerCase().includes(q),
      )
      .slice(0, 5);

    return { categories, providers, services };
  },
};
