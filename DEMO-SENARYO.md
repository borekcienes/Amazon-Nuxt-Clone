# Demo Video Senaryosu (3–5 Dakika)

Bu akış, dönem projesi değerlendirme kriterlerindeki tüm özellikleri sırasıyla ve eksiksiz göstermek için hazırlanmıştır.

## 00:00 – 00:40 | Açılış ve Ana Sayfa (SSR + Tam Ekran Tasarım)
- Tarayıcıda `http://localhost:3000` adresini aç.
- **Üst bar (`AppHeader`):** Logo, teslimat konumu seçici, kategori destekli arama çubuğu, karanlık/açık tema geçişi, **Hesap ve Listeler** açılır menüsü, sepet sayacı.
- **Alt menü (`SubNav`):** `alexa ile alışveriş`, **Prime** açılır önizleme penceresi, sağdaki **Premium bakım ve kozmetik mağazası** bağlantısı.
- **Ana sayfa:** Tam ekran kampanya kartlarını, **"Kategorilerde fırsatlar"** dairesel gerçek görsel karuselini ve kaydırılabilir **Günün Fırsatları** şeridini göster.

## 00:40 – 01:25 | Arama, Kategori ve Mobil Filtreleme
- Arama çubuğuna `"kulaklık"` veya `"laptop"` yazarak Express API tabanlı anlık önerileri göster.
- Bir kategoriye (`/category/elektronik`) gir; fiyat, marka, puan ve Prime filtrelerini uygula.
- Pencereyi mobil genişliğe daraltıp **Mobil Menü** ve **Mobil Filtre Çekmecesi** geçiş animasyonlarını göster.

## 01:25 – 02:10 | Ürün Detayı, Hızlı Önizleme ve Kozmetik Mağazası
- Bir ürün kartında **Hızlı Önizleme** modalını açıp kapat (yumuşak `modal-pop` animasyonu).
- Ürün detay sayfasına (`/product/p-101`) git; varyant seçimi, gerçek stüdyo görseli, teknik özellikler ve benzer ürünler bölümünü göster.
- Üst menüden **Premium bakım ve kozmetik mağazası** (`/premium-beauty`) ve **Gözatma Geçmişi** (`/history`) sayfalarını açarak gezilen ürünün otomatik kaydedildiğini göster.

## 02:10 – 03:00 | Giriş, Mini Sepet ve Sipariş Akışı (CSR)
- **Giriş Modalı** ile demo hesaba giriş yap (`demo@amazon.com.tr` / `password123`).
- Ürünü sepete ekle; sağdan açılan **Mini Sepet Çekmecesi** animasyonunu göster.
- `/cart` sayfasında `AMAZON10` veya `PRIME50` kupon kodunu uygula.
- `/checkout` sayfasında adres ve demo kart (`4543123456789012`, `12/28`, `123`) ile siparişi tamamla; **Siparişlerim** (`/account/orders`) sayfasında göründüğünü doğrula.

## 03:00 – 03:45 | Ek Özellikler ve Teknik Özet
- `alexa ile alışveriş` sol çekmecesini aç.
- **Karanlık tema** geçişini göster.
- Statik sayfalardan birini (`/about` veya `/customer-service`) açarak SSG/SSR/CSR mimarisinden bahset.
- Kapanışta VS Code veya terminalde **Atomic Design** klasör yapısını (`atoms`, `molecules`, `organisms`), `server-api/index.mjs` (15 uç nokta) ve `AI-LOG.md` / `RAPOR.md` belgelerini kısaca göster.
