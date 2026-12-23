import type { Product, ProductQueryParams, SearchSuggestion } from '~/types'
import { useCatalogStore } from '~/stores/catalog'

export function useProducts() {
  const catalog = useCatalogStore()
  const api = useApi()

  async function searchProducts(params: ProductQueryParams): Promise<Product[]> {
    return catalog.queryProducts(params)
  }

  async function getSuggestions(query: string): Promise<SearchSuggestion[]> {
    if (query.trim().length < 2) return []
    const res = await api.get<SearchSuggestion[]>(`/search/suggestions?q=${encodeURIComponent(query.trim())}`)
    return res.success ? res.data : []
  }

  return {
    categories: computed(() => catalog.categories),
    brands: computed(() => catalog.brands),
    campaigns: computed(() => catalog.campaigns),
    banners: computed(() => catalog.banners),
    deals: computed(() => catalog.deals),
    bestsellers: computed(() => catalog.bestsellers),
    lastMeta: computed(() => catalog.lastMeta),
    loading: computed(() => catalog.loading),
    apiError: computed(() => catalog.apiError),
    fetchCategories: catalog.fetchCategories,
    fetchBrands: catalog.fetchBrands,
    fetchCampaigns: catalog.fetchCampaigns,
    fetchBanners: catalog.fetchBanners,
    fetchFaqs: catalog.fetchFaqs,
    fetchDeals: catalog.fetchDeals,
    fetchBestsellers: catalog.fetchBestsellers,
    fetchProductById: catalog.fetchProductById,
    fetchRelatedProducts: catalog.fetchRelatedProducts,
    searchProducts,
    getSuggestions
  }
}
