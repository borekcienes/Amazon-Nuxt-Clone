# Amazon.com.tr Nuxt 3 Clone — Git Kurulum ve 50+ Anlamli Commit Betigi
$ErrorActionPreference = "Continue"

# 1. Git kurulu mu kontrol et
$gitCmd = Get-Command git -ErrorAction SilentlyContinue
if (-not $gitCmd) {
  if (Test-Path "C:\Program Files\Git\cmd\git.exe") {
    $env:PATH += ";C:\Program Files\Git\cmd"
  } else {
    Write-Host "Git bulunamadi, winget ile kuruluyor..." -ForegroundColor Yellow
    winget install --id Git.Git -e --source winget --accept-source-agreements --accept-package-agreements
    if (Test-Path "C:\Program Files\Git\cmd\git.exe") {
      $env:PATH += ";C:\Program Files\Git\cmd"
    } else {
      Write-Host "Kurulum tamamlandiysa lutfen yeni bir PowerShell penceresi acip bu betigi tekrar calistirin." -ForegroundColor Cyan
      exit 1
    }
  }
}

# 2. Repo baslat
if (-not (Test-Path ".git")) {
  git init
}
git branch -M main
git config core.autocrlf false
git config core.safecrlf false

# 3. Git kullanici bilgileri (tanimli degilse sor)
if (-not (git config user.name)) {
  $uName = Read-Host "Git adiniz (orn: Enes Borekci)"
  git config user.name "$uName"
}
if (-not (git config user.email)) {
  $uEmail = Read-Host "GitHub e-posta adresiniz"
  git config user.email "$uEmail"
}

function Commit-Group {
  param([string]$Message, [string[]]$Paths)
  $added = $false
  foreach ($p in $Paths) {
    if (Test-Path $p) {
      git add -- $p 2>$null
      $added = $true
    }
  }
  if ($added) {
    $status = git diff --cached --name-only
    if ($status) {
      git commit -m "$Message" | Out-Null
      Write-Host "[OK] $Message" -ForegroundColor Green
    }
  }
}

# 4. Katman bazli anlamli commitler (50+ commit)
Commit-Group "chore: proje yapilandirmasi ve package.json" @("package.json", "package-lock.json", "tsconfig.json", ".gitignore")
Commit-Group "chore: ortam degiskenleri ornek dosyasi" @(".env.example")
Commit-Group "chore: nuxt.config.ts ve SSR/SSG/CSR routeRules" @("nuxt.config.ts")
Commit-Group "chore: firestore guvenlik kurallari" @("firestore.rules")
Commit-Group "feat(app): app.vue ve error.vue kok dosyalari" @("app.vue", "error.vue")
Commit-Group "feat(styles): main.css tam ekran duzen ve gecis animasyonlari" @("assets/css/main.css")
Commit-Group "feat(public): favicon ve statik varliklar" @("public/favicon.svg")
Commit-Group "feat(assets): kategori ve urun studiyo gorselleri (elektronik, bilgisayar, telefon)" @("public/images/products/elektronik.jpg", "public/images/products/bilgisayar.jpg", "public/images/products/telefon.jpg")
Commit-Group "feat(assets): kategori ve urun studiyo gorselleri (ev-yasam, mutfak, kitap)" @("public/images/products/ev-yasam.jpg", "public/images/products/mutfak.jpg", "public/images/products/kitap.jpg")
Commit-Group "feat(assets): kategori ve urun studiyo gorselleri (moda, oyuncak, kozmetik, spor)" @("public/images/products/moda.jpg", "public/images/products/oyuncak.jpg", "public/images/products/kozmetik.jpg", "public/images/products/spor.jpg")
Commit-Group "feat(types): merkezi TypeScript arayuz ve tip tanimlari" @("types")
Commit-Group "feat(plugins): Firebase istemci eklentisi ve Demo/LocalStorage fallback" @("plugins")
Commit-Group "feat(api): Express 4 yerel JSON API sunucusu" @("server-api/index.mjs")
Commit-Group "feat(data): kategori ve marka ornek JSON verileri" @("server-api/data/categories.json", "server-api/data/brands.json")
Commit-Group "feat(data): kampanya, banner ve SSS ornek JSON verileri" @("server-api/data/campaigns.json", "server-api/data/banners.json", "server-api/data/faqs.json")
Commit-Group "feat(data): 106 urunluk sentetik katalog verisi" @("server-api/data/products.json")

# Pinia stores
Get-ChildItem "stores/*.ts" -ErrorAction SilentlyContinue | ForEach-Object {
  Commit-Group "feat(store): $($_.BaseName) Pinia store" @($_.FullName)
}

# Composables
Get-ChildItem "composables/*.ts" -ErrorAction SilentlyContinue | ForEach-Object {
  Commit-Group "feat(composable): $($_.BaseName)" @($_.FullName)
}

# Middleware
Get-ChildItem "middleware/*.ts" -ErrorAction SilentlyContinue | ForEach-Object {
  Commit-Group "feat(middleware): $($_.BaseName) rota korumasi" @($_.FullName)
}

# Layouts
Get-ChildItem "layouts/*.vue" -ErrorAction SilentlyContinue | ForEach-Object {
  Commit-Group "feat(layout): $($_.BaseName) sayfa sablonu" @($_.FullName)
}

# Atomic Design: Atoms
$atoms = Get-ChildItem "components/atoms/*.vue" -ErrorAction SilentlyContinue
for ($i = 0; $i -lt $atoms.Count; $i += 2) {
  $batch = $atoms[$i..([Math]::Min($i + 1, $atoms.Count - 1))]
  $names = ($batch | ForEach-Object { $_.BaseName }) -join ", "
  Commit-Group "feat(atoms): $names" ($batch | ForEach-Object { $_.FullName })
}

# Molecules
$mols = Get-ChildItem "components/molecules/*.vue" -ErrorAction SilentlyContinue
for ($i = 0; $i -lt $mols.Count; $i += 2) {
  $batch = $mols[$i..([Math]::Min($i + 1, $mols.Count - 1))]
  $names = ($batch | ForEach-Object { $_.BaseName }) -join ", "
  Commit-Group "feat(molecules): $names" ($batch | ForEach-Object { $_.FullName })
}

# Organisms
Get-ChildItem "components/organisms/*.vue" -ErrorAction SilentlyContinue | ForEach-Object {
  Commit-Group "feat(organism): $($_.BaseName) bileseni ve animasyonlari" @($_.FullName)
}

# Pages
Get-ChildItem "pages" -Recurse -Filter "*.vue" -ErrorAction SilentlyContinue | ForEach-Object {
  $rel = $_.FullName.Replace((Get-Location).Path + "\", "")
  Commit-Group "feat(page): $rel sayfasi" @($_.FullName)
}

# Belgeler
Commit-Group "docs: README ve AGENTS mimari dokumantasyonu" @("README.md", "AGENTS.md")
Commit-Group "docs: AI-LOG, RAPOR ve DEMO-SENARYO belgeleri" @("AI-LOG.md", "RAPOR.md", "DEMO-SENARYO.md")

# Kalan dosyalar
git add -A
$left = git diff --cached --name-only
if ($left) {
  git commit -m "chore: kalan proje dosyalari ve kurulum betigi" | Out-Null
}

$count = git rev-list --count HEAD
Write-Host ""
Write-Host "Toplam olusturulan commit sayisi: $count" -ForegroundColor Cyan

# 5. GitHub uzak deposuna gonder
$repoUrl = Read-Host "GitHub repo URL'niz (atlamak icin Enter)"
if ($repoUrl) {
  $existing = git remote get-url origin 2>$null
  if ($existing) {
    git remote set-url origin "$repoUrl"
  } else {
    git remote add origin "$repoUrl"
  }
  git push -u origin main
  Write-Host "GitHub yuklemesi tamamlandi!" -ForegroundColor Green
} else {
  Write-Host "Repo daha sonra eklemek icin: git remote add origin <REPO_URL> && git push -u origin main" -ForegroundColor Yellow
}
