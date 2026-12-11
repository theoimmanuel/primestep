'use client';

import { useState } from 'react';
import { CheckCircle2, EyeOff, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import {
  K_MIN_OUTLET,
  PRODUCT_NORM_SAMPLES,
  ProductNormSample,
  REGION_OPPORTUNITIES,
} from '@/data/aksaraPulseData';

interface AnalystViewProps {
  onVerifyToast: (message: string) => void;
}

export function AnalystView({ onVerifyToast }: AnalystViewProps) {
  const [samples, setSamples] = useState<ProductNormSample[]>(PRODUCT_NORM_SAMPLES);

  const handleVerify = (id: string) => {
    setSamples((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'Verified', confidence: 0.99 } : s))
    );
    onVerifyToast('Item ditambahkan ke kamus normalisasi produk & ditandai Verified.');
  };

  const pendingCount = samples.filter((s) => s.status === 'Needs Review').length;

  return (
    <section className="space-y-6">
      {/* 4 POC Validation & Quality Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#151C26] border border-[#242F3F] rounded-2xl p-5">
          <p className="text-xs text-[#9AA5B4] uppercase tracking-wider">Akurasi Kategori SKU</p>
          <div className="flex items-baseline gap-2 mt-2">
            <h3 className="text-2xl font-bold text-[#8FC0AE]">93.4%</h3>
            <span className="text-[11px] text-[#9AA5B4]">Target ≥ 90%</span>
          </div>
          <p className="text-[11px] text-[#9AA5B4] mt-1">Kamus + rapidfuzz + LLM fallback</p>
        </div>

        <div className="bg-[#151C26] border border-[#242F3F] rounded-2xl p-5">
          <p className="text-xs text-[#9AA5B4] uppercase tracking-wider">Akurasi Merek SKU</p>
          <div className="flex items-baseline gap-2 mt-2">
            <h3 className="text-2xl font-bold text-[#8FAEC9]">86.2%</h3>
            <span className="text-[11px] text-[#9AA5B4]">Target ≥ 80%</span>
          </div>
          <p className="text-[11px] text-[#9AA5B4] mt-1">Dievaluasi pada sampel berlabel</p>
        </div>

        <div className="bg-[#151C26] border border-[#242F3F] rounded-2xl p-5">
          <p className="text-xs text-[#9AA5B4] uppercase tracking-wider">Pemulihan Jeda Sintetis</p>
          <div className="flex items-baseline gap-2 mt-2">
            <h3 className="text-2xl font-bold text-[#8FC0AE]">88.0%</h3>
            <span className="text-[11px] text-[#9AA5B4]">Target ≥ 80% (±1 mgg)</span>
          </div>
          <p className="text-[11px] text-[#9AA5B4] mt-1">Ground-truth generator</p>
        </div>

        <div className="bg-[#151C26] border border-[#242F3F] rounded-2xl p-5">
          <p className="text-xs text-[#9AA5B4] uppercase tracking-wider">Kebocoran Privasi k_min</p>
          <div className="flex items-baseline gap-2 mt-2">
            <h3 className="text-2xl font-bold text-[#8FC0AE]">0 Sel</h3>
            <span className="text-[11px] text-[#9AA5B4]">k_min = {K_MIN_OUTLET}</span>
          </div>
          <p className="text-[11px] text-[#9AA5B4] mt-1">Lolos uji k-anonymity API &amp; UI</p>
        </div>
      </div>

      {/* Main Grid: Product Normalization Queue + Privacy k_min Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-[#151C26] border border-[#242F3F] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#1C2836] text-[#7AA2D4]">
                <Wrench className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#ECEFF4]">
                  Antrean Normalisasi Produk POS
                </h3>
                <p className="text-xs text-[#9AA5B4]">
                  Pemetaan <code className="text-[#8FAEC9]">nama_produk_raw</code> → Master Katalog
                </p>
              </div>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#2A241B] text-[#D8B480] border border-[#423726]">
              {pendingCount} Perlu Review
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#242F3F] text-xs">
              <thead>
                <tr className="text-left text-[#9AA5B4] uppercase text-[10px] tracking-wider">
                  <th className="pb-2.5 font-medium">Teks Kasir Raw</th>
                  <th className="pb-2.5 font-medium">Hasil Normalisasi</th>
                  <th className="pb-2.5 font-medium text-right">Keyakinan</th>
                  <th className="pb-2.5 font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#202A38]">
                {samples.map((item) => (
                  <tr key={item.id} className="hover:bg-[#1A222E]">
                    <td className="py-3 pr-2 font-mono text-[#D8B480]">{item.rawName}</td>
                    <td className="py-3 pr-2">
                      <p className="text-[#ECEFF4] font-medium">{item.normalized}</p>
                      <p className="text-[10px] text-[#9AA5B4]">Metode: {item.method}</p>
                    </td>
                    <td className="py-3 pr-2 text-right font-semibold text-[#D8DEE9]">
                      {Math.round(item.confidence * 100)}%
                    </td>
                    <td className="py-3 text-right">
                      {item.status === 'Verified' ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8FC0AE]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleVerify(item.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1C2836] hover:bg-[#243447] text-[#8FAEC9] border border-[#2E4057] text-[11px] font-semibold cursor-pointer"
                        >
                          <Sparkles className="w-3 h-3" /> Setujui
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#151C26] border border-[#242F3F] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#1A2825] text-[#6CA892]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#ECEFF4]">
                Audit Privasi &amp; Ambang k_min
              </h3>
              <p className="text-xs text-[#9AA5B4]">
                Sel dengan &lt; {K_MIN_OUTLET} outlet otomatis disembunyikan/digabung
              </p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            {REGION_OPPORTUNITIES.map((reg) => (
              <div
                key={reg.id}
                className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                  reg.isSuppressed
                    ? 'bg-[#251A1D] border-[#4A2C31]'
                    : 'bg-[#0F151D] border-[#202A38]'
                }`}
              >
                <div>
                  <p className="font-semibold text-[#ECEFF4]">{reg.city}</p>
                  <p className="text-[11px] text-[#9AA5B4]">{reg.outletCount} outlet aktif</p>
                </div>
                {reg.isSuppressed ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#332024] text-[#D89598] border border-[#523036] text-[10px] font-semibold">
                    <EyeOff className="w-3 h-3" /> Disembunyikan (&lt;{K_MIN_OUTLET})
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1A2825] text-[#8FC0AE] border border-[#2C423B] text-[10px] font-semibold">
                    <CheckCircle2 className="w-3 h-3" /> Ditampilkan
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
