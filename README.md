# Amazon.com.tr E-Ticaret Ön Yüz Klonu (Nuxt 3 + Vue 3 + TypeScript + Atomic Design)

Web Programlama dersi dönem projesi kapsamında **eğitim amaçlı** geliştirilmiş kapsamlı **Amazon.com.tr** ön yüz klonudur. Ticari amaç taşımaz; tüm ürünler, markalar, görseller (çevrimdışı sentetik SVG) ve fiyatlar örnek veridir.

## Hedef Site Seçim Gerekçesi

Türkiye'nin en yüksek trafikli e-ticaret platformlarından biri olan **Amazon.com.tr**, zengin kategori hiyerarşisi, çoklu filtreleme deneyimi, Prime üyelik akışı, sepet/sonra al kurgusu ve çok adımlı sipariş süreci ile modern ön yüz mimarisini (SSR/SSG/CSR hibrit render, Atomic Design, Pinia state yönetimi, Firebase ve REST API entegrasyonu) uçtan uca uygulamak için güçlü bir referans sunmaktadır.

## Teknoloji Yığını

- **Framework**: Nuxt 3 (Vue 3.4+, `<script setup lang="ts">`, Composition API)
- **Dil**: TypeScript (`strict: true`, sıfır `any`)
- **Durum Yönetimi**: Pinia (`auth`, `cart`, `favorites`, `catalog`, `orders`, `ui`)
- **Tasarım Sistemi**: Tailwind CSS + **Atomic Design** (`atoms`, `molecules`, `organisms`) + Koyu Tema (Dark Mode) desteği
- **Yerel REST API**: Özel Express 4 sunucusu (`server-api/index.mjs`, port `3001`, yerel `.json` veri dosyaları — `json-server` kullanılmaz)
- **Kimlik Doğrulama ve Veritabanı**: Firebase Authentication & Cloud Firestore (6 koleksiyon: `users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`) + `.env` boşsa otomatik **Demo / LocalStorage** geri dönüş modu

## Kurulum ve Çalıştırma

### 1. Bağımlılıkları yükleyin
```bash
npm install
```

### 2. Ortam değişkenleri (isteğe bağlı)
Firebase kullanmak istiyorsanız `.env.example` dosyasını `.env` olarak kopyalayıp kendi Firebase web anahtarlarınızı girin. `.env` dosyası oluşturmazsanız uygulama otomatik olarak **Demo / LocalStorage** modunda eksiksiz çalışır.

```bash
cp .env.example .env
```

### 3. Yerel Express API sunucusunu başlatın (1. Terminal)
```bash
npm run api
```
API sunucusu `http://localhost:3001/api` adresinde çalışır.

### 4. Nuxt 3 uygulamasını başlatın (2. Terminal)
```bash
npm run dev
```
Tarayıcıda `http://localhost:3000` adresini açın.

### Üretim Derlemesi ve Statik Üretim
```bash
npm run build
npm run generate
```

## Demo Kullanıcı & Kupon Kodları

- **E-posta**: `demo@amazon.com.tr`
- **Şifre**: `password123`
- **Kupon Kodları (Ödeme Adımı)**:
  - `AMAZON10` → %10 sepet indirimi
  - `PRIME50` → 50 TL indirim
- **Demo Kart (Ödeme Adımı)**: `4543123456789012` | SKT: `12/28` | CVV: `123`

## Klasör Yapısı

```text
amazon-tr-nuxt/
├── assets/css/main.css
├── components/
│   ├── atoms/          # 16 atomik bileşen (store/API bağımsız)
│   ├── molecules/      # 13 molekül (yalnızca atomlardan oluşur, prop/emit)
│   └── organisms/      # 14 organizma (store/composable kullanabilir)
├── composables/        # 7 composable (useApi, useAuth, useCart, useProducts, ...)
├── layouts/            # 4 layout (default, auth, checkout, account)
├── middleware/         # 3 middleware (auth, guest, cart-not-empty)
├── pages/              # 27 sayfa (SSR, SSG, CSR + 404)
├── plugins/            # firebase.client.ts
├── public/             # favicon.svg
├── server-api/
│   ├── index.mjs       # Özel Express 4 API (15 GET uç noktası)
│   └── data/           # 106 ürün, 10 kategori, 10 marka, kampanya, banner, sss
├── stores/             # 6 Pinia store
├── types/index.ts      # 20+ TypeScript interface/type
├── utils/format.ts
├── AGENTS.md
├── AI-LOG.md
├── firestore.rules
├── firebase.json
├── nuxt.config.ts
├── RAPOR.md            # Kısa proje raporu (en çok 2 sayfa)
└── tailwind.config.ts
```

## Sayfa Bazlı Render Stratejisi (`routeRules`)

| Rota | Dosya | Render Modu | Middleware / Layout |
| --- | --- | --- | --- |
| `/` | `pages/index.vue` | **SSR** | `default` |
| `/category/[slug]` | `pages/category/[slug].vue` | **SSR** | `default` |
| `/search` | `pages/search.vue` | **SSR** | `default` |
| `/product/[id]` | `pages/product/[id].vue` | **SSR** | `default` |
| `/brand/[slug]` | `pages/brand/[slug].vue` | **SSR** | `default` |
| `/deals` | `pages/deals.vue` | **SSR** | `default` |
| `/bestsellers` | `pages/bestsellers.vue` | **SSR** | `default` |
| `/prime` | `pages/prime.vue` | **SSR** | `default` |
| `/about` | `pages/about.vue` | **SSG (prerender)** | `default` |
| `/faq` | `pages/faq.vue` | **SSG (prerender)** | `default` |
| `/contact` | `pages/contact.vue` | **SSG (prerender)** | `default` |
| `/privacy` | `pages/privacy.vue` | **SSG (prerender)** | `default` |
| `/returns` | `pages/returns.vue` | **SSG (prerender)** | `default` |
| `/terms` | `pages/terms.vue` | **SSG (prerender)** | `default` |
| `/cart` | `pages/cart.vue` | **CSR** | `default` |
| `/checkout` | `pages/checkout.vue` | **CSR** | `checkout` + `cart-not-empty` |
| `/order-confirmation` | `pages/order-confirmation.vue` | **CSR** | `default` |
| `/auth/login` | `pages/auth/login.vue` | **CSR** | `auth` + `guest` |
| `/auth/register` | `pages/auth/register.vue` | **CSR** | `auth` + `guest` |
| `/auth/forgot-password` | `pages/auth/forgot-password.vue` | **CSR** | `auth` + `guest` |
| `/account` | `pages/account/index.vue` | **CSR** | `account` + `auth` |
| `/account/orders` | `pages/account/orders/index.vue` | **CSR** | `account` + `auth` |
| `/account/orders/[id]` | `pages/account/orders/[id].vue` | **CSR** | `account` + `auth` |
| `/account/addresses` | `pages/account/addresses.vue` | **CSR** | `account` + `auth` |
| `/account/favorites` | `pages/account/favorites.vue` | **CSR** | `account` + `auth` |
| `/account/reviews` | `pages/account/reviews.vue` | **CSR** | `account` + `auth` |
| `/*` | `pages/[...slug].vue` | **404** | `default` |

## Express API Uç Noktaları (`http://localhost:3001/api`)

1. `GET /api/health`
2. `GET /api/products` (filtre: `q`, `category`, `brand`, `minPrice`, `maxPrice`, `prime`, `deal`, `minRating`, `sort`, `page`, `limit`)
3. `GET /api/products/:id`
4. `GET /api/products/:id/related`
5. `GET /api/categories`
6. `GET /api/categories/:slug`
7. `GET /api/categories/:slug/products`
8. `GET /api/brands`
9. `GET /api/brands/:slug`
10. `GET /api/campaigns`
11. `GET /api/banners`
12. `GET /api/search/suggestions?q=...`
13. `GET /api/bestsellers`
14. `GET /api/deals`
15. `GET /api/faqs`

## Bilinen Kısıtlamalar

- Ödeme ve sipariş onay akışları simülasyondur; gerçek ödeme altyapısına bağlı değildir.
- Canlı Amazon.com.tr API veya görselleri kullanılmaz; tüm ürünler çevrimdışı çalışan sentetik SVG illüstrasyonlarla sunulur.
- GitHub/GitLab teslimi için projeyi yerel deponuzda modül bazlı anlamlı commit'lere (≥ 50 commit) bölerek göndermeniz önerilir.
