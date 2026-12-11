'use client';

import { useCallback, useState } from 'react';
import { BrandKey, BrandMeta, PersonaMode, RegionKey } from '@/data/aksaraPulseData';
import { TopNav } from '@/components/TopNav';
import { QuickGuideBanner } from '@/components/QuickGuideBanner';
import { DataCoverageBar } from '@/components/DataCoverageBar';
import { ManagerView } from '@/components/ManagerView';
import { AnalystView } from '@/components/AnalystView';
import { InsightReportModal } from '@/components/InsightReportModal';
import { ToastContainer, ToastItem } from '@/components/ToastContainer';

export default function HomePage() {
  const [persona, setPersona] = useState<PersonaMode>('manager');
  const [selectedBrand, setSelectedBrand] = useState<BrandKey>('merek_a');
  const [regionFilter, setRegionFilter] = useState<RegionKey>('all');
  const [showGuide, setShowGuide] = useState(false);
  const [reportBrand, setReportBrand] = useState<BrandMeta | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((message: string, tone: 'slate' | 'sage' = 'slate') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  return (
    <>
      <TopNav
        persona={persona}
        onPersonaChange={setPersona}
        regionFilter={regionFilter}
        onRegionChange={setRegionFilter}
        showGuide={showGuide}
        onToggleGuide={() => setShowGuide((prev) => !prev)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <DataCoverageBar />

        {showGuide && <QuickGuideBanner onClose={() => setShowGuide(false)} />}

        {persona === 'manager' ? (
          <ManagerView
            selectedBrand={selectedBrand}
            onSelectBrand={setSelectedBrand}
            regionFilter={regionFilter}
            onOpenReport={setReportBrand}
          />
        ) : (
          <AnalystView onVerifyToast={(msg) => addToast(msg, 'sage')} />
        )}
      </main>

      <InsightReportModal
        brand={reportBrand}
        onClose={() => setReportBrand(null)}
        onCopySuccess={() => addToast('Laporan Markdown disalin ke clipboard.', 'slate')}
      />

      <ToastContainer toasts={toasts} />
    </>
  );
}
