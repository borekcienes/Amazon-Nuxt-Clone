# AGENTS.md — Proje Geliştirme Kuralları

Bu dosya, projede çalışan yapay zeka kodlama ajanları ve geliştiriciler için mimari ve kod kalitesi kurallarını tanımlar.

## Teknoloji Yığını
- **Framework:** Nuxt 3 (Vue 3, `<script setup lang="ts">`, Composition API)
- **Dil:** TypeScript (`strict: true`, açık `any` yasaktır)
- **Durum Yönetimi:** Pinia (`stores/`)
- **Stil:** Tailwind CSS (mobil, tablet ve masaüstü responsive + karanlık tema)
- **Katalog API:** Yerel Express 4 sunucusu (`server-api/index.mjs`, port `3001`, veri kaynağı `server-api/data/*.json`)
- **Kullanıcı Verisi:** Firebase Auth + Cloud Firestore (`plugins/firebase.client.ts`, `firestore.rules`, Demo/LocalStorage fallback destekli)

## Atomic Design Kuralları
Bağımlılık yönü **yalnızca yukarı doğrudur**:
1. **`components/atoms/`**: Tek sorumlu en küçük arayüz parçaları. Store, API, composable veya molecule/organism **içe aktaramaz**.
2. **`components/molecules/`**: Birden fazla atomun birleşimidir. Yalnızca `props`/`emits` ile çalışır; store veya API çağrısı **içermez**.
3. **`components/organisms/`**: Bağımsız arayüz bölümleridir. Gerekirse composable ve Pinia store kullanabilir.
4. **`layouts/` (Templates)**: Sayfa iskeletidir (`default`, `auth`, `checkout`, `account`). Yalnızca yerleşim ve `<slot />` içerir.
5. **`pages/`**: Rotaya karşılık gelir; `useSeoMeta`, `useAsyncData` ve organism bileşenlerini birleştirir.

## İsimlendirme ve Kod Standartları
- Bileşenler: `PascalCase.vue` (`BaseButton.vue`, `SearchBar.vue`, `ProductCard.vue`).
- Composable'lar: `useCamelCase.ts`.
- Store'lar: `camelCase.ts` (`useAuthStore`, `useCartStore` vb.).
- Tipler: Yalnızca merkezi `types/index.ts` dosyasında tutulur.

## Yapılmaması Gerekenler
- Options API (`export default { data(), methods: {} }`) kullanılmaz.
- Açık `any` tipi kullanılmaz.
- `json-server` gibi hazır mock API araçları kullanılmaz; Express sunucusu elle yazılmıştır.
- API anahtarları veya gizli Firebase bilgileri repoya veya ajan bağlamına yazılmaz.
- Hedef sitenin canlı API'lerine otomatik istek (scraping) atılmaz; tüm katalog verileri sentetik/örnek JSON dosyalarından okunur.
