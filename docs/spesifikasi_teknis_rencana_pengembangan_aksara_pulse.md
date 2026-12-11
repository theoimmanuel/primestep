# Aksara Pulse: Analytics Pipeline, Commercial Filtering, Dashboard & Marketing Plan
**Integrasi Real-Time Media Intelligence (Elasticsearch `xplore`) & Sistem Transaksi POS (AINO–Aksara)**

---

## 1. Arsitektur Pipeline Data Analytics

Pipeline dirancang untuk menyaring sinyal percakapan publik dari indeks Elasticsearch (`xplore`), memetakan sinyal yang bernilai komersial ke katalog produk ritel, dan menggabungkannya dengan data transaksi aktual dari ekosistem POS & Payment Gateway AINO–Aksara.

### A. Tahap 1: Data Extraction & Commercial Filtering Layer (Elasticsearch)
Sebelum data media masuk ke tahap pencocokan produk, diterapkan **4 lapis penyaringan komersial (*Commercial Filtering*)** pada *query* Elasticsearch agar hanya sinyal yang memicu niat beli (*purchase intent*) dan aman bagi merek (*brand-safe*) yang diproses:

1. **Brand Safety & Non-Commercial Topic Exclusion:**
   * Mengecualikan artikel dan unggahan bersentimen negatif (`-sentiment.keyword:negatif`) serta menyaring keluar topik politik praktis, hukum/kriminal, konflik, dan bencana berat agar iklan *brand* tidak pernah muncul berdekatan dengan isu sensitif.
   * Mempertahankan eksklusi frasa *boilerplate* media seperti `"live streaming"`, `"portal berita"`, dan `"divisi humas polri"` yang sudah ada pada konfigurasi `xplore`.
2. **Commercial Domain & Lifestyle Whitelisting:**
   * Memprioritaskan dokumen dan percakapan yang masuk dalam klaster topik gaya hidup, kuliner/F&B, kesehatan/kebugaran, ritel, cuaca/musim, hiburan/konser, serta kebutuhan rumah tangga.
3. **Purchase-Intent & Action Signal Scoring:**
   * Memberikan bobot tinggi pada frasa dan komentar media sosial (`IG` dan `X`) yang mengandung sinyal transaksi atau pencarian solusi (contoh: *"beli di mana"*, *"rekomendasi"*, *"review"*, *"promo"*, *"viral"*, *"obat"*, *"minuman"*, *"terdekat"*).
4. **Organic Credibility Filter (Anti-Buzzer Weighting):**
   * Memanfaatkan metrik klaster komunitas (*Louvain community detection*) dari pipeline analitik `xplore` untuk menurunkan bobot lonjakan kata kunci yang hanya digerakkan oleh jaringan akun terkoordinasi (*buzzer*), sehingga iklan hanya dipicu oleh tren organik konsumen.

### B. Tahap 2: POS & Payment Signal Extraction (Aksara Data Warehouse)
* Menarik ringkasan transaksi harian per kategori produk dan per wilayah merchant melalui endpoint integrasi (*Transaction Summary API* & *Sub-Merchant Transaction Summary*) dari sistem MPOS dan aplikasi *Commerce*.
* Metrik utama: volume transaksi QRIS/VA, total nilai belanja (*GMV*), *average basket size*, dan distribusi jam sibuk (*peak hours*) per koordinat merchant.

### C. Tahap 3: Transformation & Semantic Matching (Python Analytics Middleware)
1. **Semantic Product-to-Phrase Mapping:**
   * Menggunakan model *sentence embedding* (`LazarusNLP/all-indo-e5-small-v4`) yang sudah beroperasi di pipeline `xplore` untuk menghitung kemiripan kosinus (*cosine similarity*) antara `phrases.keyword` yang lolos *commercial filtering* dengan katalog kategori SKU di sistem POS Aksara.
   * Contoh: Frasa *"cuaca panas"* atau *"minuman elektrolit"* dipetakan otomatis ke kategori POS `Beverage > Cold Drinks > Isotonic`.
2. **Geo-Spatial Join (District/Radius Level):**
   * Mencocokkan atribut lokasi media (`ners.location` / `geo` geohash) dengan klaster lokasi merchant POS (tingkat kecamatan atau radius 1–5 km).
3. **Feature Engineering (Scoring Metrics):**
   * **Commercial Trend Velocity ($V_{comm}$):** Persentase laju pertumbuhan penyebutan frasa komersial dalam 48 jam terakhir dibandingkan rata-rata bergerak 7 hari sebelumnya (`now-7d`).
   * **POS Sales Lift ($L_{pos}$):** Persentase kenaikan transaksi kategori terkait di mesin kasir pada wilayah yang sama.

### D. Tahap 4: Decision & Trigger Classification Engine
Hasil penggabungan skor disimpan ke tabel analitik (PostgreSQL) dan diklasifikasikan ke dalam **4 status pemicu otomatis**:

| Status Sinyal | Kriteria Analitik | Output Rekomendasi Sistem |
| :--- | :--- | :--- |
| **1. Emerging Viral** | $V_{comm} > +150\%$ (48 jam), lolos filter organik, $L_{pos} < +10\%$ | **Trial & Awareness Trigger:** Permintaan baru terbentuk di media; dorong percobaan produk di kasir. |
| **2. Confirmed Boom** | $V_{comm} > +80\%$, $L_{pos} > +25\%$ | **Cross-Sell & Upsell Trigger:** Tren sudah terbukti menghasilkan penjualan; tawarkan produk pendamping. |
| **3. Local Event / Weather** | Lonjakan entitas lokasi/event lokal di berita daerah + lonjakan transaksi POS pada jam spesifik | **Flash Hyper-Local Trigger:** Aktifkan promo kilat berbasis lokasi dan jam sibuk. |
| **4. Fading Trend** | $V_{comm}$ turun $> 30\%$, $L_{pos}$ melambat | **Inventory Clearance Trigger:** Sarankan paket *bundling* untuk menghabiskan stok merchant. |

---

## 2. Implementasi Dashboard (Dual-Persona Architecture)

Dashboard diimplementasikan dalam dua antarmuka terpisah sesuai kebutuhan pengguna, dengan memanfaatkan panel visual interaktif (Grafana/ECharts atau Web Dashboard terintegrasi).

### A. Persona 1: B2B Brand Partner & Internal Ad-Ops Console
Ditujukan untuk tim pemasaran Aksara dan prinsipal *brand* (FMCG/distributor) untuk memantau efektivitas tren dan mengelola kampanye iklan skala wilayah:
1. **Commercial Filtering Control Bar:** Kontrol interaktif untuk mengaktifkan filter *Brand Safety* (`-Negatif & Politik`), pembobotan organik anti-buzzer (*Louvain*), serta pemfilteran domain komersial (F&B, Kesehatan/Cuaca, Lifestyle).
2. **Executive KPI Strip:** Menampilkan *Commercial Trend Velocity*, *POS Sales Lift (%)*, *Organic Credibility Score (%)*, dan *Closed-Loop ROAS* (rasio belanja riil terhadap biaya iklan).
3. **Dual-Axis Correlation Chart (Time-Series):** Grafik garis ganda yang menyandingkan kurva lonjakan tren media komersial dengan kurva pertumbuhan transaksi QRIS/POS untuk membuktikan jeda konversi (*conversion lag*) H+1 hingga H+3.
4. **Early Demand Radar (Actionable Trigger Cards):** Kartu peringatan otomatis untuk setiap kategori/wilayah yang masuk status *Emerging Viral* atau *Confirmed Boom*, dilengkapi tombol **"Launch Campaign"** 1-klik.
5. **Hyper-Local Cluster Heatmap:** Peta interaktif yang menggabungkan sebaran isu/tren komersial wilayah dengan kepadatan merchant aktif Aksara beserta jam puncak transaksinya.
6. **Attribution & Redemption Table:** Tabel pelacakan performa kampanye secara *end-to-end* (Tayangan Struk $\rightarrow$ Kupon Diklaim $\rightarrow$ Transaksi Ulang di Kasir).

### B. Persona 2: Merchant Self-Serve Growth Widget (Di Dashboard Settlement POS)
Disematkan langsung pada halaman monitoring *settlement* merchant Aksara agar pemilik usaha dapat langsung mengeksekusi promosi tanpa keahlian analisis data:
1. **Settlement Balance Header:** Menampilkan saldo *net settlement* harian merchant yang siap dicairkan H+1.
2. **Hyper-Local Opportunity Card:** Notifikasi berbasis bahasa sederhana mengenai tren di radius 3 km sekitar toko (contoh: *"Pencarian & pembicaraan Kopi Susu Gula Aren naik 65% di sekitar area Anda minggu ini"*).
3. **1-Click Budget Allocator:** *Slider* alokasi anggaran promosi harian (misal Rp25.000 – Rp200.000) yang dapat dipotong langsung dari saldo *settlement* merchant, lengkap dengan estimasi jangkauan pembeli QRIS di sekitar toko.
4. **Live Digital Receipt Preview:** Pratinjau langsung tampilan banner/kupon promo yang akan muncul di layar konfirmasi pembayaran pembeli.

---

## 3. Rekomendasi Langkah Pemasaran Lanjutan (Go-To-Market & Growth Strategy)

Agar fitur analitik dan dashboard ini menghasilkan adopsi cepat dan monetisasi nyata, berikut adalah 4 langkah strategis pemasaran yang direkomendasikan:

### Langkah 1: Pilot Program "Closed-Loop Proof of Concept" (Bulan 1)
* **Target:** 100–200 merchant padat transaksi di satu klaster geografis (misal area kampus/kuliner Yogyakarta) dan 2–3 *brand* FMCG lokal/regional (kategori minuman atau makanan ringan).
* **Skema Penawaran:** Gratis biaya penayangan iklan (*0% Ad-Placement Fee*) selama 14 hari pertama, selaras dengan momentum periode sosialisasi integrasi pembayaran.
* **Tujuan Pemasaran:** Mengumpulkan studi kasus (*case study*) berbasis data riil—misalnya: *"Kampanye berbasis tren cuaca menghasilkan tingkat penukaran kupon 18% di kasir MPOS dalam 72 jam"*—sebagai materi penjualan utama (*sales kit*) B2B.

### Langkah 2: Penjualan Paket *Brand Co-Op* ke Prinsipal FMCG (Bulan 2–3)
* **Proposisi Nilai:** Menjual **atribusi pembelian offline yang terukur**, bukan sekadar *impression* atau *likes* seperti media sosial. *Brand* hanya membayar berbasis performa (*Cost-Per-Redemption* atau *Cost-Per-Targeted-Receipt*).
* **Produk yang Ditawarkan:**
  * **Trigger-Based Sponsorship:** *Brand* mengunci kata kunci/tren komersial tertentu (misal saat indeks cuaca panas atau tren olahraga naik, kupon *brand* tersebut otomatis muncul di seluruh struk digital QRIS kategori F&B).
  * **Category Exclusivity per Klaster:** Hak eksklusif penayangan iklan di radius area kampus atau perkantoran tertentu.

### Langkah 3: Aktivasi *Merchant Self-Serve* via Insentif Saldo Settlement (Bulan 3–4)
* **Mekanisme Akuisisi:** Memanfaatkan tim *Sales/Canvasser* saat proses *onboarding* merchant maupun notifikasi *in-app* untuk menawarkan **kredit iklan perdana gratis** (misal Rp20.000) bagi merchant yang mengaktifkan fitur promosi berbasis tren.
* **Friksi Pembayaran Nol:** Karena anggaran iklan dipotong langsung dari *net settlement* harian merchant (bukan meminta merchant transfer manual di muka), tingkat konversi aktivasi iklan mandiri akan jauh lebih tinggi.

### Langkah 4: Monetisasi *Retail Trend Intelligence* (Data-as-a-Service) (Bulan 5+)
* **Target:** Distributor barang konsumsi, agensi riset pasar, dan prinsipal *brand* nasional.
* **Model Bisnis:** Menyediakan akses langganan bulanan (*SaaS Subscription*) ke modul *Market Intelligence Dashboard* yang memetakan pergerakan tren media komersial vs. indeks daya beli riil per kota/kecamatan secara *real-time*.

---

## 4. Roadmap Teknis Pengembangan (12 Minggu)

| Fase | Fokus Pengembangan | Deliverable Utama |
| :--- | :--- | :--- |
| **Fase 1 (Minggu 1–3)** | **Commercial Filtering & SKU Mapping** | Implementasi *query* DSL Elasticsearch khusus komersial (`xplore`) dan standarisasi tabel master kategori produk POS Aksara. |
| **Fase 2 (Minggu 4–6)** | **Correlation Middleware & API Bridge** | Layanan Python penghubung Elasticsearch dengan *Transaction Summary API* AINO–Aksara untuk menghitung $V_{comm}$, $L_{pos}$, dan *Organic Credibility Score*. |
| **Fase 3 (Minggu 7–9)** | **Ad-Slot MVP & Attribution Tracking** | Integrasi banner kupon dinamis pada layar struk pasca-pembayaran QRIS (MPOS & Commerce) beserta sistem validasi kode promo. |
| **Fase 4 (Minggu 10–12)** | **Dashboard & Self-Serve Settlement Ads** | Peluncuran antarmuka *B2B Command Console* dan fitur potong saldo *settlement* harian bagi merchant Aksara. |