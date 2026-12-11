# Data Analytics Dashboard

**Intelijen Pasar Berbasis Fusi Analitik Media Sosial dan Data Penjualan Agregat Point of Sales UMKM untuk Strategi Pemasaran Pemilik Merek**  
*(Market Intelligence through Fusion of Social Media Analytics and Aggregated SME Point-of-Sales Data for Brand Marketing Strategy)*

## Fitur Utama

- **Brand / Trade Manager View:**
  - Ringkasan Merek (`Merek A`–`Merek E`, kategori Minuman Kemasan & Kopi Sachet): volume buzz, share of voice, net sentiment, penjualan agregat POS UMKM, dan jeda optimal.
  - Tren Mingguan (Buzz Media vs. Penjualan POS) & **Lead–Lag Explorer** (cross-correlation & Granger p-value).
  - **Prakiraan Penjualan (Baseline vs. Model Fusi)** dengan metrik backtest **WAPE, sMAPE, dan MASE**.
  - **Peringatan Sinyal Dini** (z-score) & **Analisis Kesenjangan Minat–Penjualan per Wilayah** dengan perlindungan privasi `k_min_outlet = 5`.
  - **Topik & Sentimen per Aspek** (Harga, Rasa, Ketersediaan, Promo, Kemasan).
  - **Ekspor Laporan Insight (`.md`)** dengan angka teragregasi yang dapat ditelusuri.
- **Analis Internal (Data & Privasi) View:**
  - Antrean review manual **Normalisasi Produk POS** (`nama_produk_raw` → master katalog).
  - Audit privasi `k_min_outlet = 5` dan ringkasan validasi generator sintetis.

## Menjalankan Aplikasi

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Build Produksi

```bash
npm run lint
npm run build
npm run start
```
