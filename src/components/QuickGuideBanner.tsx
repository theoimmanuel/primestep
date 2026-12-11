'use client';

import { GitMerge, ShieldAlert, TrendingUp, X } from 'lucide-react';

interface QuickGuideBannerProps {
  onClose: () => void;
}

export function QuickGuideBanner({ onClose }: QuickGuideBannerProps) {
  return (
    <div className="bg-[#151C26] border border-[#2F3E52] rounded-2xl p-4 sm:p-5 relative">
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup panduan"
        className="absolute top-3.5 right-3.5 p-1.5 rounded-lg text-[#9AA5B4] hover:text-[#ECEFF4] hover:bg-[#1E2733] transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>

      <p className="text-xs font-semibold text-[#8FAEC9] uppercase tracking-wider mb-1">
        Ringkasan Konsep &amp; Batasan Lingkup POC
      </p>
      <p className="text-xs text-[#9AA5B4] mb-3.5">
        Market Intelligence through Fusion of Social Media Analytics and Aggregated SME
        Point-of-Sales Data for Brand Marketing Strategy
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
        <div className="p-3.5 rounded-xl bg-[#0F151D] border border-[#202A38] flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#1C2836] text-[#7AA2D4] shrink-0">
            <GitMerge className="w-4 h-4" />
          </div>
          <div>
            <p className="font-semibold text-[#ECEFF4]">1. Fusi Sinyal Teragregasi</p>
            <p className="text-[#9AA5B4] mt-1 leading-relaxed">
              Menggabungkan sinyal media publik (berita, YouTube, Trends) dengan data penjualan POS
              UMKM pada unit <strong>minggu × kabupaten/kota × merek</strong>.
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#0F151D] border border-[#202A38] flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#1A2825] text-[#6CA892] shrink-0">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <p className="font-semibold text-[#ECEFF4]">2. Lead–Lag &amp; Prakiraan</p>
            <p className="text-[#9AA5B4] mt-1 leading-relaxed">
              Mengukur jeda prediktif (bukan klaim kausal) serta menguji apakah fitur media
              menurunkan error prakiraan (<strong>WAPE</strong>) dibanding baseline.
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#0F151D] border border-[#202A38] flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#2A241B] text-[#C99D66] shrink-0">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <p className="font-semibold text-[#ECEFF4]">3. Privasi &amp; Di Luar Lingkup</p>
            <p className="text-[#9AA5B4] mt-1 leading-relaxed">
              Tidak ada profil pelanggan individu, username media sosial, atau integrasi payment
              gateway produksi. Wilayah &lt; 5 outlet otomatis disembunyikan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
