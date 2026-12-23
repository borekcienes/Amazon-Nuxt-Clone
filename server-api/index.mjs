import express from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.join(__dirname, 'data')

function readJson(filename) {
  const full = path.join(DATA_DIR, filename)
  return JSON.parse(fs.readFileSync(full, 'utf-8'))
}

const products = readJson('products.json')
const categories = readJson('categories.json')
const brands = readJson('brands.json')
const campaigns = readJson('campaigns.json')
const banners = readJson('banners.json')
const faqs = readJson('faqs.json')

const app = express()
const PORT = Number(process.env.API_PORT || 3001)

app.use(cors())
app.use(express.json())

function filterSortPaginate(list, query) {
  let result = [...list]

  if (query.q && String(query.q).trim()) {
    const term = String(query.q).trim().toLowerCase()
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.categoryName.toLowerCase().includes(term) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(term))
    )
  }

  if (query.category && query.category !== 'all') {
    result = result.filter((p) => p.category === String(query.category))
  }

  if (query.brand && query.brand !== 'all') {
    const wanted = String(query.brand).split(',').map((b) => b.trim().toLowerCase())
    result = result.filter(
      (p) => wanted.includes(p.brand.toLowerCase()) || wanted.includes(p.brandSlug.toLowerCase())
    )
  }

  if (query.prime === 'true' || query.prime === '1') {
    result = result.filter((p) => p.isPrime)
  }

  if (query.deal === 'true' || query.deal === '1') {
    result = result.filter((p) => p.isDeal || (p.discountPercent || 0) >= 15)
  }

  if (query.minPrice) {
    const min = Number(query.minPrice)
    if (!Number.isNaN(min)) result = result.filter((p) => p.price >= min)
  }

  if (query.maxPrice) {
    const max = Number(query.maxPrice)
    if (!Number.isNaN(max) && max > 0) result = result.filter((p) => p.price <= max)
  }

  if (query.minRating) {
    const r = Number(query.minRating)
    if (!Number.isNaN(r) && r > 0) result = result.filter((p) => p.rating >= r)
  }

  switch (query.sort) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
      break
    case 'discount':
      result.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0))
      break
    default:
      result.sort((a, b) => Number(b.isBestSeller || false) - Number(a.isBestSeller || false) || b.reviewCount - a.reviewCount)
  }

  const page = Math.max(1, Number(query.page || 1))
  const limit = Math.min(100, Math.max(1, Number(query.limit || 20)))
  const total = result.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const start = (page - 1) * limit
  const paged = result.slice(start, start + limit)

  return { data: paged, meta: { page, limit, total, totalPages } }
}

// 1. Health
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      products: products.length,
      categories: categories.length,
      brands: brands.length
    }
  })
})

// 2. Products list (filter + sort + pagination)
app.get('/api/products', (req, res) => {
  const result = filterSortPaginate(products, req.query)
  res.json({ success: true, ...result })
})

// 3. Single product
app.get('/api/products/:id', (req, res) => {
  const found = products.find((p) => p.id === req.params.id)
  if (!found) {
    return res.status(404).json({ success: false, error: 'Ürün bulunamadı.' })
  }
  res.json({ success: true, data: found })
})

// 4. Related products
app.get('/api/products/:id/related', (req, res) => {
  const current = products.find((p) => p.id === req.params.id)
  if (!current) {
    return res.status(404).json({ success: false, error: 'Ürün bulunamadı.' })
  }
  const related = products
    .filter((p) => p.id !== current.id && p.category === current.category)
    .slice(0, 8)
  res.json({ success: true, data: related })
})

// 5. Categories list
app.get('/api/categories', (_req, res) => {
  res.json({ success: true, data: categories })
})

// 6. Single category
app.get('/api/categories/:slug', (req, res) => {
  const cat = categories.find((c) => c.slug === req.params.slug)
  if (!cat) {
    return res.status(404).json({ success: false, error: 'Kategori bulunamadı.' })
  }
  res.json({ success: true, data: cat })
})

// 7. Category products (filter + sort + pagination)
app.get('/api/categories/:slug/products', (req, res) => {
  const cat = categories.find((c) => c.slug === req.params.slug)
  if (!cat) {
    return res.status(404).json({ success: false, error: 'Kategori bulunamadı.' })
  }
  const filtered = products.filter((p) => p.category === cat.slug)
  const result = filterSortPaginate(filtered, req.query)
  res.json({ success: true, ...result })
})

// 8. Brands list
app.get('/api/brands', (_req, res) => {
  res.json({ success: true, data: brands })
})

// 9. Single brand with its products
app.get('/api/brands/:slug', (req, res) => {
  const brand = brands.find((b) => b.slug === req.params.slug)
  if (!brand) {
    return res.status(404).json({ success: false, error: 'Marka bulunamadı.' })
  }
  const brandProducts = products.filter((p) => p.brandSlug === brand.slug)
  res.json({ success: true, data: { brand, products: brandProducts } })
})

// 10. Campaigns
app.get('/api/campaigns', (_req, res) => {
  res.json({ success: true, data: campaigns })
})

// 11. Banners
app.get('/api/banners', (_req, res) => {
  res.json({ success: true, data: banners })
})

// 12. Search suggestions
app.get('/api/search/suggestions', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase()
  if (!q) {
    return res.json({ success: true, data: [] })
  }
  const suggestions = []
  categories
    .filter((c) => c.name.toLowerCase().includes(q))
    .slice(0, 3)
    .forEach((c) => suggestions.push({ id: c.id, text: c.name, type: 'category', link: `/category/${c.slug}` }))
  brands
    .filter((b) => b.name.toLowerCase().includes(q))
    .slice(0, 3)
    .forEach((b) => suggestions.push({ id: b.id, text: b.name, type: 'brand', link: `/brand/${b.slug}` }))
  products
    .filter((p) => p.title.toLowerCase().includes(q))
    .slice(0, 6)
    .forEach((p) => suggestions.push({ id: p.id, text: p.title, type: 'product', link: `/product/${p.id}` }))
  res.json({ success: true, data: suggestions.slice(0, 8) })
})

// 13. Bestsellers
app.get('/api/bestsellers', (req, res) => {
  let list = [...products].sort((a, b) => b.reviewCount - a.reviewCount)
  if (req.query.category && req.query.category !== 'all') {
    list = list.filter((p) => p.category === String(req.query.category))
  }
  res.json({ success: true, data: list.slice(0, 30) })
})

// 14. Deals
app.get('/api/deals', (req, res) => {
  let list = products.filter((p) => p.isDeal || (p.discountPercent || 0) >= 15)
  if (req.query.category && req.query.category !== 'all') {
    list = list.filter((p) => p.category === String(req.query.category))
  }
  res.json({ success: true, data: list })
})

// 15. FAQs
app.get('/api/faqs', (_req, res) => {
  res.json({ success: true, data: faqs })
})

// 404 fallback
app.use('/api/*', (_req, res) => {
  res.status(404).json({ success: false, error: 'İstenen API ucu bulunamadı.' })
})

app.listen(PORT, () => {
  console.log(`Express Katalog API çalışıyor: http://localhost:${PORT}/api/health`)
})
