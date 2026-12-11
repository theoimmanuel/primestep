'use client';

import { useEffect } from 'react';
import { Copy, Download, FileText, X } from 'lucide-react';
import { BrandMeta, DATA_COVERAGE, K_MIN_OUTLET } from '@/data/aksaraPulseData';

interface InsightReportModalProps {
  brand: BrandMeta | null;
  onClose: () => void;
  onCopySuccess: () => void;
}

export function buildMarkdownReport(brand: BrandMeta): string {
  return `# Laporan Insight Pasar: ${brand.name} (${brand.subCategory})

> **Cakupan Data:** ${DATA_COVERAGE.totalOutlets} Outlet UMKM Teragregasi | ${DATA_COVERAGE.periodLabel} | Sumber Media: ${DATA_COVERAGE.mediaSources.join(', ')} | Ambang Privasi: k_min_outlet = ${K_MIN_OUTLET} (${DATA_COVERAGE.suppressedCells} wilayah < ${K_MIN_OUTLET} outlet digabung ke level provinsi).

## 1. Ringkasan Metrik Utama
- **Kategori:** ${brand.category} — ${brand.subCategory}
- **Volume Buzz Mingguan:** ${brand.summary.weeklyBuzz.toLocaleString('id-ID')} mention (${brand.summary.buzzDelta})
- **Net Sentiment:** +${brand.summary.netSentiment}
- **Share of Voice:** ${brand.summary.shareOfVoice}%
- **Penjualan Agregat POS UMKM:** ${brand.summary.posSalesUnits.toLocaleString('id-ID')} unit (${brand.summary.salesDelta})

## 2. Analisis Lead–Lag & Prakiraan (Fusi Media + POS)
- **Jeda Optimal (Asosiasi Prediktif, bukan kausal):** ${brand.leadLagProfile.bestLagLabel}
- **Evaluasi Backtest Prakiraan:**
  - Baseline WAPE: ${brand.forecast.metrics.baselineWape}
  - Model Fusi WAPE: ${brand.forecast.metrics.fusionWape} (${brand.forecast.metrics.wapeImprovement})
  - sMAPE: ${brand.forecast.metrics.smape} | MASE: ${brand.forecast.metrics.mase}

## 3. Temuan Utama
${brand.insightBullets.map((b) => `- ${b}`).join('\n')}

## 4. Rekomendasi Strategi Pemasaran
${brand.recommendations.map((r) => `- ${r}`).join('\n')}
`;
}

export function InsightReportModal({
  brand,
  onClose,
  onCopySuccess,
}: InsightReportModalProps) {
  useEffect(() => {
    if (!brand) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [brand, onClose]);

  if (!brand) return null;

  const markdown = buildMarkdownReport(brand);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(markdown);
    onCopySuccess();
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-insight-${brand.key}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#151C26] border border-[#2B3749] rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[88vh] flex flex-col"
      >
        <div className="flex items-center justify-between border-b border-[#242F3F] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#1E2A3A] text-[#7AA2D4]">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 id="report-modal-title" className="text-sm sm:text-base font-bold text-[#ECEFF4]">
                Laporan Insight Otomatis — {brand.name}
              </h3>
              <p className="text-[11px] text-[#9AA5B4]">
                Semua angka berasal dari hasil komputasi teragregasi
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup laporan"
            className="p-1.5 rounded-lg text-[#9AA5B4] hover:text-[#ECEFF4] hover:bg-[#1E2733] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <pre className="flex-1 overflow-y-auto rounded-xl bg-[#0F151D] border border-[#202A38] p-4 text-xs text-[#D8DEE9] whitespace-pre-wrap font-mono leading-relaxed">
          {markdown}
        </pre>

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[#242F3F]">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1C2430] hover:bg-[#242F3E] border border-[#2E3B4E] text-xs font-semibold text-[#D8DEE9] cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            Salin Markdown
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5E81AC] hover:bg-[#6E92BD] text-xs font-semibold text-[#ECEFF4] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Unduh .md
          </button>
        </div>
      </div>
    </div>
  );
}
