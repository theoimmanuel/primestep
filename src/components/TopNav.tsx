'use client';

import { BarChart2, ChevronDown, HelpCircle, MapPin } from 'lucide-react';
import { PersonaMode, RegionKey } from '@/data/aksaraPulseData';

interface TopNavProps {
  persona: PersonaMode;
  onPersonaChange: (mode: PersonaMode) => void;
  regionFilter: RegionKey;
  onRegionChange: (region: RegionKey) => void;
  showGuide: boolean;
  onToggleGuide: () => void;
}

export function TopNav({
  persona,
  onPersonaChange,
  regionFilter,
  onRegionChange,
  showGuide,
  onToggleGuide,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#0E131A]/95 backdrop-blur-md border-b border-[#242F3F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5">
          {/* Generic Brand Identity */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1E2A3A] border border-[#32445C] flex items-center justify-center shrink-0">
                <BarChart2 className="w-5 h-5 text-[#7AA2D4]" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-base sm:text-lg font-semibold tracking-tight text-[#ECEFF4]">
                    Data Analytics Dashboard
                  </h1>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#1C2733] text-[#8FAEC9] border border-[#2C3B4E]">
                    Social Media + POS UMKM
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-[#9AA5B4] line-clamp-1">
                  Intelijen Pasar Berbasis Fusi Analitik Media Sosial &amp; Data Penjualan Agregat
                  POS UMKM
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleGuide}
              aria-expanded={showGuide}
              className={`lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                showGuide
                  ? 'bg-[#223042] text-[#D8DEE9] border-[#3B506B]'
                  : 'bg-[#151C26] text-[#B4BECC] border-[#242F3F] hover:border-[#344358]'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Lingkup POC
            </button>
          </div>

          {/* Controls: Persona Switcher & Province Filter */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div
              role="tablist"
              aria-label="Pilih persona dashboard"
              className="inline-flex p-1 rounded-xl bg-[#151C26] border border-[#242F3F] w-full sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={persona === 'manager'}
                onClick={() => onPersonaChange('manager')}
                className={`flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs transition-all cursor-pointer ${
                  persona === 'manager'
                    ? 'font-semibold bg-[#223042] text-[#E5E9F0] border border-[#3B506B]'
                    : 'font-medium text-[#9AA5B4] hover:text-[#D8DEE9] border border-transparent'
                }`}
              >
                Brand / Trade Manager
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={persona === 'analyst'}
                onClick={() => onPersonaChange('analyst')}
                className={`flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs transition-all cursor-pointer ${
                  persona === 'analyst'
                    ? 'font-semibold bg-[#1E2E2B] text-[#DCE9E4] border border-[#35524B]'
                    : 'font-medium text-[#9AA5B4] hover:text-[#D8DEE9] border border-transparent'
                }`}
              >
                Analis Internal (Data &amp; Privasi)
              </button>
            </div>

            {persona === 'manager' && (
              <div className="relative flex-1 sm:flex-initial min-w-[190px]">
                <MapPin className="w-3.5 h-3.5 text-[#7AA2D4] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  aria-label="Filter wilayah provinsi"
                  value={regionFilter}
                  onChange={(e) => onRegionChange(e.target.value as RegionKey)}
                  className="w-full appearance-none bg-[#151C26] border border-[#242F3F] hover:border-[#344358] text-[#D8DEE9] text-xs font-medium rounded-xl pl-8 pr-8 py-2.5 focus:outline-none focus:border-[#5E81AC] transition-colors cursor-pointer"
                >
                  <option value="all">Semua Wilayah (DIY, Jateng, Jatim)</option>
                  <option value="diy">DI Yogyakarta</option>
                  <option value="jateng">Jawa Tengah</option>
                  <option value="jatim">Jawa Timur</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#9AA5B4] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            )}

            <button
              type="button"
              onClick={onToggleGuide}
              aria-expanded={showGuide}
              className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                showGuide
                  ? 'bg-[#223042] text-[#E5E9F0] border-[#3B506B]'
                  : 'bg-[#151C26] text-[#B4BECC] border-[#242F3F] hover:border-[#344358]'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Lingkup POC
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
