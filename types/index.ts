export type CategorySlug =
  | 'elektronik'
  | 'bilgisayar'
  | 'telefon'
  | 'ev-yasam'
  | 'mutfak'
  | 'kitap'
  | 'moda'
  | 'oyuncak'
  | 'kozmetik'
  | 'spor'

export interface ProductVariantOption {
  name: string
  color?: string
  priceDelta?: number
}

export interface ProductVariant {
  label: string
  options: ProductVariantOption[]
}

export interface Product {
  id: string
  asin: string
  title: string
  brand: string
  brandSlug: string
  category: CategorySlug
  categoryName: string
  price: number
  originalPrice?: number
  discountPercent?: number
  rating: number
  reviewCount: number
  isPrime: boolean
  isBestSeller?: boolean
  isChoice?: boolean
  isDeal?: boolean
  dealClaimedPercent?: number
  bestSellerRank?: number
  inStock: boolean
  stockCount: number
  seller: string
  shippedBy: string
  deliveryDays: number
  installmentCount: number
  shortFeatures: string[]
  description: string
  specs: Record<string, string>
  variants?: ProductVariant[]
  imageType: string
  imageColor: string
  accentColor: string
  tags: string[]
  images: string[]
}

export interface Category {
  id: CategorySlug
  slug: CategorySlug
  name: string
  description: string
  accentColor: string
  subcategories: string[]
}

export interface Brand {
  id: string
  slug: string
  name: string
  description: string
  country: string
  featuredCategory: CategorySlug
  accentColor: string
}

export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  badge: string
  discountText: string
  bgFrom: string
  bgTo: string
  linkTo: string
  endDate: string
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  ctaText: string
  ctaLink: string
  position: 'hero-left' | 'hero-top' | 'strip'
  bgColor: string
}

export interface FaqItem {
  id: string
  category: string
  question: string
  answer: string
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  title: string
  comment: string
  verifiedPurchase: boolean
  helpfulCount: number
  createdAt: string
}

export interface CartItem {
  productId: string
  title: string
  price: number
  image: string
  brand: string
  seller: string
  isPrime: boolean
  quantity: number
  selectedVariants: Record<string, string>
  isGift: boolean
  addedAt: string
}

export interface Address {
  id: string
  userId: string
  label: string
  fullName: string
  phone: string
  city: string
  district: string
  streetAddress: string
  postalCode: string
  isDefault: boolean
}

export type OrderStatus = 'Hazırlanıyor' | 'Kargoda' | 'Teslim Edildi' | 'İptal Edildi'

export interface OrderItem {
  productId: string
  title: string
  price: number
  quantity: number
  image: string
  seller: string
  selectedVariants: Record<string, string>
}

export interface Order {
  id: string
  userId: string
  orderNumber: string
  items: OrderItem[]
  subtotal: number
  shippingCost: number
  discountAmount: number
  total: number
  status: OrderStatus
  paymentMethod: string
  shippingAddress: Address
  createdAt: string
  estimatedDelivery: string
  promoCode?: string
}

export interface UserProfile {
  uid: string
  email: string
  displayName: string
  phone?: string
  isPrime: boolean
  primeSince?: string
  createdAt: string
}

export interface ToastMessage {
  id: number
  text: string
  type: 'success' | 'info' | 'warning' | 'error'
}

export interface ProductQueryParams {
  q?: string
  category?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  prime?: boolean
  deal?: boolean
  minRating?: number
  sort?: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'discount'
  page?: number
  limit?: number
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  meta?: PaginationMeta
  error?: string
}

export interface SearchSuggestion {
  id: string
  text: string
  type: 'product' | 'category' | 'brand'
  link: string
}

export interface ValidationRule {
  required?: boolean
  minLength?: number
  maxLength?: number
  email?: boolean
  pattern?: RegExp
  message?: string
}
