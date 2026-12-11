'use client';

import {
  AlertTriangle,
  BarChart3,
  Clock,
  FileText,
  MapPin,
  MessageSquare,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  BRANDS_DATA,
  BrandKey,
  BrandMeta,
  REGION_OPPORTUNITIES,
  RegionKey,
} from '@/data/aksaraPulseData';
import { CorrelationChart } from './CorrelationChart';
import { LeadLagChart } from './LeadLagChart';
import { ForecastChart } from './ForecastChart';

interface ManagerViewProps {
  selectedBrand: BrandKey;
  onSelectBrand: (brand: BrandKey) => void;
  regionFilter: RegionKey;
  onOpenReport: (brand: BrandMeta) => void;
}

export function ManagerView({
  selectedBrand,
  onSelectBrand,
  regionFilter,
  onOpenReport,
}: ManagerViewProps) {
  const brand = BRANDS_DATA[selectedBrand];
  const allBrands = Object.values(BRANDS_DATA);

  const visibleRegions = REGION_OPPORTUNITIES.filter(
    (r) => !r.isSuppressed && (regionFilter === 'all' || r.province === regionFilter)
  );
  const suppressedCount = REGION_OPPORTUNITIES.filter(
    (r) => r.isSuppressed && (regionFilter === 'all' || r.province === regionFilter)
  ).length;

  return (
    <section className="space-y-6">
      {/* Brand Selector Bar + Export Report CTA */}
      <div className="bg-[#151C26] border border-[#242F3F] rounded-2xl p-4 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8FAEC9]">
            Skenario Demo: Minuman Kemasan &amp; Kopi Sachet
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {allBrands.map((b) => (
              <button
                key={b.key}
                type="button"
                onClick={() => onSelectBrand(b.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  selectedBrand === b.key
                    ? 'bg-[#223042] text-[#ECEFF4] border-[#445C7A]'
                    : 'bg-[#0F151D] text-[#9AA5B4] border-[#202A38] hover:text-[#D8DEE9] hover:border-[#2F3D52]'
                }`}
              >
                {b.name}{' '}
                <span className="hidden sm:inline text-[10px] font-normal opacity-80">
                  ({b.subCategory})
                </span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenReport(brand)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#5E81AC] hover:bg-[#6D90BA] text-[#ECEFF4] font-semibold text-xs transition-colors cursor-pointer shrink-0"
        >
          <FileText className="w-4 h-4" />
          Ekspor Laporan Insight (.md)
        </button>
      </div>

      {/* 1. Ringkasan Merek (4 KPI Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#151C26] border border-[#242F3F] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-medium text-[#9AA5B4] uppercase tracking-wider">
              Volume Buzz Mingguan
            </span>
            <span className="p-2 rounded-xl bg-[#1C2836] text-[#7AA2D4]">
              <MessageSquare className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#ECEFF4]">
              {brand.summary.weeklyBuzz.toLocaleString('id-ID')}
            </h3>
            <span className="text-xs font-semibold text-[#7AA2D4]">{brand.summary.buzzDelta}</span>
          </div>
          <p className="text-xs text-[#9AA5B4] mt-1.5">
            Share of Voice: <strong className="text-[#D8DEE9]">{brand.summary.shareOfVoice}%</strong>
          </p>
        </div>

        <div className="bg-[#151C26] border border-[#242F3F] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-medium text-[#9AA5B4] uppercase tracking-wider">
              Net Sentiment
            </span>
            <span className="p-2 rounded-xl bg-[#2A241B] text-[#C99D66]">
              <Sparkles className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#ECEFF4]">
              +{brand.summary.netSentiment}
            </h3>
            <span className="text-xs font-semibold text-[#C99D66]">IndoBERT</span>
          </div>
          <p className="text-xs text-[#9AA5B4] mt-1.5">
            Agregat berita, YouTube &amp; media sosial
          </p>
        </div>

        <div className="bg-[#151C26] border border-[#242F3F] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-medium text-[#9AA5B4] uppercase tracking-wider">
              Penjualan Agregat POS
            </span>
            <span className="p-2 rounded-xl bg-[#1A2825] text-[#6CA892]">
              <ShoppingBag className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#ECEFF4]">
              {brand.summary.posSalesUnits.toLocaleString('id-ID')}
            </h3>
            <span className="text-xs font-semibold text-[#6CA892]">
              {brand.summary.salesDelta}
            </span>
          </div>
          <p className="text-xs text-[#9AA5B4] mt-1.5">Unit terjual (agregat outlet UMKM)</p>
        </div>

        <div className="bg-[#151C26] border border-[#242F3F] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-medium text-[#9AA5B4] uppercase tracking-wider">
              Jeda Optimal (Lead–Lag)
            </span>
            <span className="p-2 rounded-xl bg-[#252232] text-[#A293C9]">
              <Clock className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#ECEFF4]">
              L+{brand.summary.optimalLagWeeks} Minggu
            </h3>
            <span className="text-xs font-semibold text-[#6CA892]">
              r = {brand.summary.leadLagCorr}
            </span>
          </div>
          <p className="text-xs text-[#9AA5B4] mt-1.5">
            Granger p = {brand.summary.grangerPValue} (asosiasi prediktif)
          </p>
        </div>
      </div>

      {/* 2. Tren Mingguan (Buzz vs POS) + Lead-Lag Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-[#151C26] border border-[#242F3F] rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-semibold text-[#ECEFF4]">
                Tren Mingguan: Indeks Buzz Media vs. Penjualan POS ({brand.name})
              </h3>
              <p className="text-xs text-[#9AA5B4]">
                Membandingkan sinyal minat publik dengan penjualan riil teragregasi per minggu
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs shrink-0">
              <span className="flex items-center gap-1.5 text-[#7AA2D4]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#7AA2D4]" /> Buzz
              </span>
              <span className="flex items-center gap-1.5 text-[#6CA892]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#6CA892]" /> POS
              </span>
            </div>
          </div>
          <CorrelationChart
            labels={brand.weeklySeries.weeks}
            mediaSeries={brand.weeklySeries.buzzIndex}
            posSeries={brand.weeklySeries.posSalesIndex}
          />
        </div>

        <div className="lg:col-span-5 bg-[#151C26] border border-[#242F3F] rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-base font-semibold text-[#ECEFF4]">Lead–Lag Explorer</h3>
                <p className="text-xs text-[#9AA5B4]">
                  Cross-correlation setelah detrend/differencing
                </p>
              </div>
              <BarChart3 className="w-4 h-4 text-[#6CA892]" />
            </div>

            <LeadLagChart
              lags={brand.leadLagProfile.lags}
              correlations={brand.leadLagProfile.correlations}
              optimalLagWeeks={brand.summary.optimalLagWeeks}
            />
          </div>

          <div className="mt-4 p-3 rounded-xl bg-[#0F151D] border border-[#202A38] text-xs">
            <p className="font-semibold text-[#8FC0AE]">{brand.leadLagProfile.bestLagLabel}</p>
            <p className="text-[#9AA5B4] mt-1">
              Catatan metodologi: nilai ini menunjukkan <strong>asosiasi prediktif</strong>, bukan
              klaim kausalitas langsung.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Prakiraan Penjualan (Baseline vs Fusi) + Peringatan Sinyal Dini */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-[#151C26] border border-[#242F3F] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-[#ECEFF4]">
                Prakiraan Penjualan Mingguan: Baseline vs. Model Fusi
              </h3>
              <p className="text-xs text-[#9AA5B4]">
                Evaluasi rolling-origin backtest dengan regresor eksogen media
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#1A2825] text-[#8FC0AE] border border-[#2C423B]">
              <TrendingUp className="w-3.5 h-3.5" />
              WAPE {brand.forecast.metrics.wapeImprovement}
            </span>
          </div>

          <ForecastChart
            weeks={brand.forecast.weeks}
            actual={brand.forecast.actual}
            baseline={brand.forecast.baseline}
            fusion={brand.forecast.fusion}
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center text-xs">
            <div className="p-2.5 rounded-xl bg-[#0F151D] border border-[#202A38]">
              <p className="text-[11px] text-[#9AA5B4]">Baseline WAPE</p>
              <p className="font-bold text-[#D8DEE9] mt-0.5">{brand.forecast.metrics.baselineWape}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0F151D] border border-[#2C423B]">
              <p className="text-[11px] text-[#9AA5B4]">Fusi WAPE</p>
              <p className="font-bold text-[#8FC0AE] mt-0.5">{brand.forecast.metrics.fusionWape}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0F151D] border border-[#202A38]">
              <p className="text-[11px] text-[#9AA5B4]">sMAPE</p>
              <p className="font-bold text-[#8FAEC9] mt-0.5">{brand.forecast.metrics.smape}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0F151D] border border-[#202A38]">
              <p className="text-[11px] text-[#9AA5B4]">MASE</p>
              <p className="font-bold text-[#8FAEC9] mt-0.5">{brand.forecast.metrics.mase}</p>
            </div>
          </div>
        </div>

        {/* Peringatan Sinyal Dini */}
        <div className="lg:col-span-5 bg-[#151C26] border border-[#242F3F] rounded-2xl p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-[#ECEFF4]">Peringatan Sinyal Dini</h3>
              <p className="text-xs text-[#9AA5B4]">
                Deteksi lonjakan buzz (z-score / STL residual)
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#2A241B] text-[#D8B480] border border-[#423726]">
              <AlertTriangle className="w-3.5 h-3.5" />
              {brand.earlySignals.length} Peringatan
            </span>
          </div>

          <div className="space-y-3 flex-1">
            {brand.earlySignals.length > 0 ? (
              brand.earlySignals.map((sig) => (
                <div
                  key={sig.id}
                  className="p-3.5 rounded-xl bg-[#0F151D] border border-[#202A38] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                        sig.severity === 'high'
                          ? 'bg-[#2A241B] text-[#D8B480] border-[#423726]'
                          : 'bg-[#1C2836] text-[#8FAEC9] border-[#2E4057]'
                      }`}
                    >
                      {sig.zScore}
                    </span>
                    <span className="text-[11px] font-semibold text-[#8FC0AE]">
                      {sig.predictedLag}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#ECEFF4]">{sig.region}</p>
                  <p className="text-[11px] text-[#9AA5B4] leading-relaxed">{sig.note}</p>
                </div>
              ))
            ) : (
              <div className="p-4 rounded-xl bg-[#0F151D] border border-[#202A38] text-xs text-[#9AA5B4]">
                Tidak ada lonjakan z-score di atas ambang batas untuk {brand.name} minggu ini.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. Kuadran Peluang Wilayah + Topik & Aspek */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-[#151C26] border border-[#242F3F] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#ECEFF4]">
                Analisis Kesenjangan Minat–Penjualan per Wilayah
              </h3>
              <p className="text-xs text-[#9AA5B4]">
                Minat tinggi + penjualan rendah = Peluang Distribusi UMKM
              </p>
            </div>
            <MapPin className="w-4 h-4 text-[#7AA2D4]" />
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#242F3F] text-xs">
              <thead>
                <tr className="text-left text-[#9AA5B4] uppercase text-[10px] tracking-wider">
                  <th className="pb-2.5 font-medium">Kabupaten / Kota</th>
                  <th className="pb-2.5 font-medium text-right">Outlet</th>
                  <th className="pb-2.5 font-medium text-right">Minat</th>
                  <th className="pb-2.5 font-medium text-right">Penjualan</th>
                  <th className="pb-2.5 font-medium text-right">Kuadran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#202A38]">
                {visibleRegions.map((reg) => (
                  <tr key={reg.id} className="hover:bg-[#1A222E]">
                    <td className="py-2.5 pr-2">
                      <p className="font-semibold text-[#ECEFF4]">{reg.city}</p>
                      <p className="text-[11px] text-[#9AA5B4]">{reg.topBrand}</p>
                    </td>
                    <td className="py-2.5 pr-2 text-right text-[#B4BECC]">{reg.outletCount}</td>
                    <td className="py-2.5 pr-2 text-right font-semibold text-[#8FAEC9]">
                      {reg.interestIndex}
                    </td>
                    <td className="py-2.5 pr-2 text-right font-semibold text-[#D8DEE9]">
                      {reg.salesPenetration}%
                    </td>
                    <td className="py-2.5 text-right">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                          reg.quadrant === 'Peluang Distribusi'
                            ? 'bg-[#2A241B] text-[#D8B480] border-[#423726]'
                            : 'bg-[#1A2825] text-[#8FC0AE] border-[#2C423B]'
                        }`}
                      >
                        {reg.quadrant}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {suppressedCount > 0 && (
            <p className="text-[11px] text-[#9AA5B4] bg-[#0F151D] border border-[#202A38] rounded-xl px-3 py-2">
              {suppressedCount} wilayah dengan jumlah outlet &lt; 5 disembunyikan/digabung ke level
              provinsi sesuai aturan privasi <code className="text-[#8FC0AE]">k_min_outlet</code>.
            </p>
          )}
        </div>

        {/* Topik & Aspek */}
        <div className="lg:col-span-6 bg-[#151C26] border border-[#242F3F] rounded-2xl p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-[#ECEFF4]">
              Topik &amp; Sentimen per Aspek ({brand.name})
            </h3>
            <p className="text-xs text-[#9AA5B4]">
              Ekstraksi aspek (harga, rasa, ketersediaan, kemasan, promo) dari media sosial &amp;
              ulasan
            </p>
          </div>

          <div className="space-y-3">
            {brand.aspects.map((asp) => (
              <div
                key={asp.aspect}
                className="p-3 rounded-xl bg-[#0F151D] border border-[#202A38] space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#ECEFF4]">
                    {asp.aspect}{' '}
                    <span className="text-[11px] font-normal text-[#9AA5B4]">
                      ({asp.mentions.toLocaleString('id-ID')} mention)
                    </span>
                  </span>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="text-[#6CA892]">+{asp.positivePct}%</span>
                    <span className="text-[#9AA5B4]">{asp.neutralPct}%</span>
                    <span className="text-[#C87A7E]">-{asp.negativePct}%</span>
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-[#1E2733] overflow-hidden flex">
                  <div className="bg-[#6CA892] h-full" style={{ width: `${asp.positivePct}%` }} />
                  <div className="bg-[#6C788B] h-full" style={{ width: `${asp.neutralPct}%` }} />
                  <div className="bg-[#C87A7E] h-full" style={{ width: `${asp.negativePct}%` }} />
                </div>
                <p className="text-[11px] text-[#9AA5B4]">{asp.sampleInsight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
