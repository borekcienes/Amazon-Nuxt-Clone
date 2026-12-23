# Kısa Proje Raporu — Amazon.com.tr E-Ticaret Klonu

## 1. Proje Özeti
Bu proje, Web Programlama dersi dönem projesi gereksinimleri doğrultusunda **Amazon.com.tr** arayüzünün eğitim amaçlı ön yüz klonu olarak **Nuxt 3 + Vue 3 (Composition API) + TypeScript (`strict: true`) + Pinia + Atomic Design + Express 4 + Firebase** teknolojileriyle geliştirilmiştir.

## 2. Karşılaşılan Zorluklar ve Çözümler
- **Hydration Uyumsuzluğu Riski**: `localStorage` ve Firebase Auth istemci tarafına özel olduğundan, tüm okuma/yazma işlemleri `import.meta.client` korumasıyla ve `plugins/firebase.client.ts` içinde izole edilmiştir.
- **Canlı Amazon Görselleri ve API Kısıtları**: Gerçek siteye bağımlılık ve telif sorunlarını önlemek için çevrimdışı çalışan sentetik SVG ürün görselleri ve özel Express 4 REST API (`server-api/index.mjs`, port `3001`, 15 GET ucu) oluşturulmuştur.
- **Firebase Anahtarı Olmadan Çalıştırma**: `.env` dosyası boş bırakıldığında uygulamanın kırılmaması için tüm kullanıcı verisi store'larına (`auth`, `cart`, `favorites`, `orders`) otomatik **Demo / LocalStorage** geri dönüş mekanizması eklenmiştir.
- **Atomic Design Bağımlılık Disiplini**: `atoms` ve `molecules` katmanlarının store veya API'ye doğrudan erişmesi engellenmiş; yalnızca `organisms` ve `pages` katmanlarının veri kaynaklarıyla konuşması sağlanmıştır.

## 3. Yapay Zeka Araçlarının Katkısı
- **Hızlı İskelet ve Tekrarlı İşler**: 106 ürünlük sentetik JSON veri setinin üretimi, 16 atom / 13 molekül / 14 organizma bileşeninin şablonlanması ve 27 sayfalık dosya yapısının kurulması ciddi zaman tasarrufu sağladı.
- **Tutarlı Tip Güvenliği**: `types/index.ts` altındaki 22 interface/type ile API yanıtları, Pinia store'ları ve bileşen prop'larında `any` kullanılmadan sıkı tip güvenliği korundu.
- **Dokümantasyon**: `AGENTS.md`, `AI-LOG.md` ve `README.md` dosyaları proje mimarisiyle birebir uyumlu biçimde üretildi.

## 4. Yapay Zekanın Yetersiz Kaldığı Noktalar ve Elle Doğrulama
- **Eksik Gereksinimlerin Yakalanması**: İlk geçişte **mobil filtre çekmecesi (`MobileFilterDrawer.vue`)**, **giriş modalı (`LoginModal.vue`)**, bazı sayfalardaki **`useSeoMeta` Open Graph etiketleri** ve `prime.vue` içindeki açık **`useUiStore` import'u** eksik kalmıştı. Gereksinim belgesiyle satır satır yapılan denetim sonucunda bu eksikler elle tespit edilip kapatıldı.
- **Canlı Çalıştırma ve Görsel Doğrulama**: Çevrimdışı derleme ortamında `npm install`, `nuxt build`, `nuxt generate` ve tarayıcı konsolundaki gerçek hidrasyon/responsive kontrollerinin öğrenci tarafından yerel makinede ayrıca doğrulanması gerekir.
