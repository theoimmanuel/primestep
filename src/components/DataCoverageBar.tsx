'use client';

import { Database, Lock, Radio, Store } from 'lucide-react';
import { DATA_COVERAGE, K_MIN_OUTLET } from '@/data/aksaraPulseData';

export function DataCoverageBar() {
  return (
    <div className="bg-[#151C26] border border-[#242F3F] rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[11px]">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[#B4BECC]">
        <span className="inline-flex items-center gap-1.5">
          <Store className="w-3.5 h-3.5 text-[#7AA2D4]" />
          <strong className="text-[#ECEFF4]">{DATA_COVERAGE.totalOutlets} Outlet UMKM</strong>{' '}
          teragregasi
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-[#6CA892]" />
          Periode: <strong className="text-[#ECEFF4]">{DATA_COVERAGE.periodLabel}</strong>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Radio className="w-3.5 h-3.5 text-[#C99D66]" />
          Sumber: <span className="text-[#D8DEE9]">{DATA_COVERAGE.mediaSources.join(' · ')}</span>
        </span>
      </div>

      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#1A2623] border border-[#2C423B] text-[#8FC0AE] font-medium">
        <Lock className="w-3 h-3" />
        <span>
          Privasi k-anonymity aktif (k_min = {K_MIN_OUTLET} outlet ·{' '}
          {DATA_COVERAGE.suppressedCells} wilayah digabung)
        </span>
      </div>
    </div>
  );
}
