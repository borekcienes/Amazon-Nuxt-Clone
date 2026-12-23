import { defineStore } from 'pinia'
import { ref } from 'vue'
import type {
  ApiResponse,
  Banner,
  Brand,
  Campaign,
  Category,
  FaqItem,
  PaginationMeta,
  Product,
  ProductQueryParams
} from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const campaigns = ref<Campaign[]>([])
  const banners = ref<Banner[]>([])
  const faqs = ref<FaqItem[]>([])
  const deals = ref<Product[]>([])
  const bestsellers = ref<Product[]>([])
  const lastMeta = ref<PaginationMeta | null>(null)
  const loading = ref(false)
  const apiError = ref<string | null>(null)

  function getApiBase(): string {
    return useRuntimeConfig().public.apiBaseUrl
  }

  async function fetchJson<T>(path: string): Promise<ApiResponse<T> | null> {
    apiError.value = null
    try {
      const response = await $fetch<ApiResponse<T>>(`${getApiBase()}${path}`)
      if (!response.success) {
        apiError.value = response.error ?? 'Veri alınırken bir hata oluştu.'
        return null
      }
      return response
    } catch {
      apiError.value = 'Yerel Express API sunucusuna (port 3001) ulaşılamadı. `npm run api` komutunun çalıştığından emin olun.'
      return null
    }
  }

  async function fetchCategories(): Promise<Category[]> {
    if (categories.value.length > 0) return categories.value
    const res = await fetchJson<Category[]>('/categories')
    if (res) categories.value = res.data
    return categories.value
  }

  async function fetchBrands(): Promise<Brand[]> {
    if (brands.value.length > 0) return brands.value
    const res = await fetchJson<Brand[]>('/brands')
    if (res) brands.value = res.data
    return brands.value
  }

  async function fetchCampaigns(): Promise<Campaign[]> {
    if (campaigns.value.length > 0) return campaigns.value
    const res = await fetchJson<Campaign[]>('/campaigns')
    if (res) campaigns.value = res.data
    return campaigns.value
  }

  async function fetchBanners(): Promise<Banner[]> {
    if (banners.value.length > 0) return banners.value
    const res = await fetchJson<Banner[]>('/banners')
    if (res) banners.value = res.data
    return banners.value
  }

  async function fetchFaqs(): Promise<FaqItem[]> {
    if (faqs.value.length > 0) return faqs.value
    const res = await fetchJson<FaqItem[]>('/faqs')
    if (res) faqs.value = res.data
    return faqs.value
  }

  async function fetchDeals(limit = 16): Promise<Product[]> {
    const res = await fetchJson<Product[]>(`/deals?limit=${limit}`)
    if (res) deals.value = res.data
    return deals.value
  }

  async function fetchBestsellers(limit = 16): Promise<Product[]> {
    const res = await fetchJson<Product[]>(`/bestsellers?limit=${limit}`)
    if (res) bestsellers.value = res.data
    return bestsellers.value
  }

  async function queryProducts(params: ProductQueryParams = {}): Promise<Product[]> {
    loading.value = true
    try {
      const sp = new URLSearchParams()
      if (params.q) sp.set('q', params.q)
      if (params.category) sp.set('category', params.category)
      if (params.brand) sp.set('brand', params.brand)
      if (params.minPrice !== undefined) sp.set('minPrice', String(params.minPrice))
      if (params.maxPrice !== undefined) sp.set('maxPrice', String(params.maxPrice))
      if (params.prime) sp.set('prime', 'true')
      if (params.deal) sp.set('deal', 'true')
      if (params.minRating !== undefined) sp.set('minRating', String(params.minRating))
      if (params.sort) sp.set('sort', params.sort)
      if (params.page) sp.set('page', String(params.page))
      if (params.limit) sp.set('limit', String(params.limit))
      const qs = sp.toString()
      const res = await fetchJson<Product[]>(`/products${qs ? `?${qs}` : ''}`)
      if (res) {
        lastMeta.value = res.meta ?? null
        return res.data
      }
      return []
    } finally {
      loading.value = false
    }
  }

  async function fetchProductById(id: string): Promise<Product | null> {
    const res = await fetchJson<Product>(`/products/${encodeURIComponent(id)}`)
    return res ? res.data : null
  }

  async function fetchRelatedProducts(id: string): Promise<Product[]> {
    const res = await fetchJson<Product[]>(`/products/${encodeURIComponent(id)}/related`)
    return res ? res.data : []
  }

  return {
    categories,
    brands,
    campaigns,
    banners,
    faqs,
    deals,
    bestsellers,
    lastMeta,
    loading,
    apiError,
    fetchJson,
    fetchCategories,
    fetchBrands,
    fetchCampaigns,
    fetchBanners,
    fetchFaqs,
    fetchDeals,
    fetchBestsellers,
    queryProducts,
    fetchProductById,
    fetchRelatedProducts
  }
})
