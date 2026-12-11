export type BrandKey = 'merek_a' | 'merek_b' | 'merek_c' | 'merek_d' | 'merek_e';
export type RegionKey = 'diy' | 'jateng' | 'jatim' | 'all';
export type PersonaMode = 'manager' | 'analyst';

export interface BrandMeta {
  key: BrandKey;
  name: string;
  category: string;
  subCategory: string;
  summary: {
    weeklyBuzz: number;
    buzzDelta: string;
    netSentiment: number; // -100 to +100
    shareOfVoice: number; // %
    posSalesUnits: number;
    salesDelta: string;
    optimalLagWeeks: number;
    leadLagCorr: number;
    grangerPValue: number;
  };
  weeklySeries: {
    weeks: string[];
    buzzIndex: number[];
    posSalesIndex: number[];
  };
  leadLagProfile: {
    lags: string[]; // ['L-2', 'L-1', 'L0', 'L+1', 'L+2', 'L+3', 'L+4']
    correlations: number[];
    bestLagLabel: string;
  };
  forecast: {
    weeks: string[];
    actual: (number | null)[];
    baseline: number[];
    fusion: number[];
    metrics: {
      baselineWape: string;
      fusionWape: string;
      wapeImprovement: string;
      smape: string;
      mase: string;
    };
  };
  aspects: {
    aspect: 'Harga' | 'Rasa' | 'Ketersediaan' | 'Kemasan' | 'Promo';
    mentions: number;
    positivePct: number;
    neutralPct: number;
    negativePct: number;
    sampleInsight: string;
  }[];
  earlySignals: {
    id: string;
    region: string;
    zScore: string;
    predictedLag: string;
    severity: 'high' | 'medium';
    note: string;
  }[];
  insightBullets: string[];
  recommendations: string[];
}

export interface RegionOpportunity {
  id: string;
  city: string;
  province: RegionKey;
  outletCount: number;
  isSuppressed: boolean; // k_min_outlet = 5
  interestIndex: number; // 0-100
  salesPenetration: number; // 0-100
  quadrant: 'Peluang Distribusi' | 'Pasar Matang' | 'Niche / Tumbuh' | 'Prioritas Rendah';
  topBrand: string;
}

export interface ProductNormSample {
  id: string;
  rawName: string;
  normalized: string;
  brand: string;
  confidence: number;
  method: 'Kamus' | 'Fuzzy (rapidfuzz)' | 'LLM Fallback';
  status: 'Verified' | 'Needs Review';
}

export const K_MIN_OUTLET = 5;

export const DATA_COVERAGE = {
  totalOutlets: 186,
  suppressedCells: 2,
  periodLabel: 'Minggu 1–12 (Data Sintetis + Adapter POS)',
  mediaSources: ['Berita Online (RSS)', 'YouTube Data v3', 'Google Trends', 'Social CSV'],
  mode: 'Synthetic Ground-Truth + Adapter Ready',
};

export const BRANDS_DATA: Record<BrandKey, BrandMeta> = {
  merek_a: {
    key: 'merek_a',
    name: 'Merek A',
    category: 'Kopi Sachet',
    subCategory: 'Kopi Susu Sachet',
    summary: {
      weeklyBuzz: 4820,
      buzzDelta: '+42.6%',
      netSentiment: 38,
      shareOfVoice: 31.4,
      posSalesUnits: 18450,
      salesDelta: '+19.8%',
      optimalLagWeeks: 2,
      leadLagCorr: 0.78,
      grangerPValue: 0.008,
    },
    weeklySeries: {
      weeks: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'],
      buzzIndex: [32, 35, 38, 44, 62, 78, 74, 68, 72, 85, 92, 89],
      posSalesIndex: [28, 30, 31, 34, 39, 48, 66, 71, 65, 69, 79, 86],
    },
    leadLagProfile: {
      lags: ['L-2', 'L-1', 'L0', 'L+1', 'L+2', 'L+3', 'L+4'],
      correlations: [0.18, 0.29, 0.44, 0.65, 0.78, 0.59, 0.34],
      bestLagLabel: 'L+2 Minggu (r = 0.78, p = 0.008)',
    },
    forecast: {
      weeks: ['M7', 'M8', 'M9', 'M10', 'M11', 'M12', 'M13 (Prakiraan)', 'M14 (Prakiraan)'],
      actual: [66, 71, 65, 69, 79, 86, null, null],
      baseline: [61, 63, 62, 64, 67, 69, 70, 71],
      fusion: [65, 70, 66, 71, 78, 85, 91, 94],
      metrics: {
        baselineWape: '14.8%',
        fusionWape: '9.2%',
        wapeImprovement: '-37.8% relatif',
        smape: '8.7%',
        mase: '0.68',
      },
    },
    aspects: [
      {
        aspect: 'Rasa',
        mentions: 1940,
        positivePct: 72,
        neutralPct: 18,
        negativePct: 10,
        sampleInsight: 'Keseimbangan manis-kopi banyak dipuji di komentar YouTube & X.',
      },
      {
        aspect: 'Harga',
        mentions: 1320,
        positivePct: 64,
        neutralPct: 24,
        negativePct: 12,
        sampleInsight: 'Harga sachet Rp 1.500–2.000 di warung dinilai kompetitif.',
      },
      {
        aspect: 'Ketersediaan',
        mentions: 810,
        positivePct: 38,
        neutralPct: 22,
        negativePct: 40,
        sampleInsight: 'Keluhan stok kosong muncul di wilayah Surakarta & Malang pinggiran.',
      },
      {
        aspect: 'Promo',
        mentions: 480,
        positivePct: 58,
        neutralPct: 30,
        negativePct: 12,
        sampleInsight: 'Bundling renteng isi 10 mendorong repeat order warung.',
      },
      {
        aspect: 'Kemasan',
        mentions: 270,
        positivePct: 61,
        neutralPct: 29,
        negativePct: 10,
        sampleInsight: 'Kemasan mudah sobek; beberapa saran ukuran jumbo.',
      },
    ],
    earlySignals: [
      {
        id: 'sig-a1',
        region: 'Kota Surakarta (Jawa Tengah)',
        zScore: 'z = +2.84',
        predictedLag: 'Potensi kenaikan dalam 2 minggu',
        severity: 'high',
        note: 'Lonjakan pencarian & diskusi YouTube terkait varian kopi susu sachet.',
      },
      {
        id: 'sig-a2',
        region: 'Kab. Malang (Jawa Timur)',
        zScore: 'z = +2.15',
        predictedLag: 'Potensi kenaikan dalam 1–2 minggu',
        severity: 'medium',
        note: 'Sentimen positif naik menjelang tanggal gajian (akhir bulan).',
      },
    ],
    insightBullets: [
      'Lonjakan percakapan media untuk Merek A memiliki asosiasi prediktif terkuat pada jeda L+2 minggu (r = 0.78, Granger p = 0.008).',
      'Model fusi (LightGBM + fitur lag media) menurunkan WAPE dari 14.8% menjadi 9.2% dibanding baseline musiman.',
      'Aspek Ketersediaan memiliki sentimen negatif tertinggi (40%), terutama di wilayah dengan indeks minat tinggi namun penetrasi POS masih rendah.',
    ],
    recommendations: [
      'Prioritaskan alokasi stok Merek A ke distributor Surakarta dan Kab. Malang dalam 7–14 hari ke depan sebelum puncak permintaan.',
      'Gunakan paket renteng isi 10 untuk mempercepat penetrasi di outlet UMKM baru.',
    ],
  },
  merek_b: {
    key: 'merek_b',
    name: 'Merek B',
    category: 'Kopi Sachet',
    subCategory: 'Kopi Hitam Sachet',
    summary: {
      weeklyBuzz: 2910,
      buzzDelta: '+14.2%',
      netSentiment: 22,
      shareOfVoice: 19.8,
      posSalesUnits: 21300,
      salesDelta: '+8.4%',
      optimalLagWeeks: 1,
      leadLagCorr: 0.61,
      grangerPValue: 0.031,
    },
    weeklySeries: {
      weeks: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'],
      buzzIndex: [45, 48, 46, 50, 54, 58, 55, 57, 61, 63, 60, 64],
      posSalesIndex: [52, 54, 53, 55, 58, 60, 62, 60, 63, 66, 65, 68],
    },
    leadLagProfile: {
      lags: ['L-2', 'L-1', 'L0', 'L+1', 'L+2', 'L+3', 'L+4'],
      correlations: [0.12, 0.24, 0.49, 0.61, 0.48, 0.31, 0.19],
      bestLagLabel: 'L+1 Minggu (r = 0.61, p = 0.031)',
    },
    forecast: {
      weeks: ['M7', 'M8', 'M9', 'M10', 'M11', 'M12', 'M13 (Prakiraan)', 'M14 (Prakiraan)'],
      actual: [62, 60, 63, 66, 65, 68, null, null],
      baseline: [59, 60, 61, 62, 63, 64, 65, 65],
      fusion: [61, 61, 64, 65, 66, 68, 70, 71],
      metrics: {
        baselineWape: '9.4%',
        fusionWape: '7.1%',
        wapeImprovement: '-24.5% relatif',
        smape: '6.8%',
        mase: '0.74',
      },
    },
    aspects: [
      {
        aspect: 'Harga',
        mentions: 1120,
        positivePct: 76,
        neutralPct: 17,
        negativePct: 7,
        sampleInsight: 'Dianggap paling ekonomis untuk konsumsi harian di warung.',
      },
      {
        aspect: 'Rasa',
        mentions: 980,
        positivePct: 60,
        neutralPct: 26,
        negativePct: 14,
        sampleInsight: 'Karakter pahit klasik kuat, stabil di segmen tradisional.',
      },
      {
        aspect: 'Ketersediaan',
        mentions: 420,
        positivePct: 81,
        neutralPct: 14,
        negativePct: 5,
        sampleInsight: 'Distribusi sangat merata di Sleman dan Semarang.',
      },
      {
        aspect: 'Promo',
        mentions: 230,
        positivePct: 45,
        neutralPct: 40,
        negativePct: 15,
        sampleInsight: 'Jarang mengadakan promo baru dibanding kompetitor.',
      },
      {
        aspect: 'Kemasan',
        mentions: 160,
        positivePct: 55,
        neutralPct: 35,
        negativePct: 10,
        sampleInsight: 'Desain tradisional, mudah dikenali di rak warung.',
      },
    ],
    earlySignals: [
      {
        id: 'sig-b1',
        region: 'Kab. Sleman (DIY)',
        zScore: 'z = +1.92',
        predictedLag: 'Potensi kenaikan ringan dalam 1 minggu',
        severity: 'medium',
        note: 'Kenaikan stabil menjelang akhir pekan & musim hujan.',
      },
    ],
    insightBullets: [
      'Merek B memiliki basis penjualan POS yang sudah matang dan stabil, dengan respons lebih cepat (L+1 minggu, r = 0.61).',
      'Ketersediaan di warung sangat baik (81% sentimen positif), namun share of voice digital masih tertinggal dari Merek A.',
    ],
    recommendations: [
      'Pertahankan distribusi existing dan uji program promo berhadiah untuk menjaga loyalitas warung.',
    ],
  },
  merek_c: {
    key: 'merek_c',
    name: 'Merek C',
    category: 'Minuman Kemasan',
    subCategory: 'Teh Kemasan Siap Minum',
    summary: {
      weeklyBuzz: 3640,
      buzzDelta: '+31.5%',
      netSentiment: 44,
      shareOfVoice: 23.1,
      posSalesUnits: 24900,
      salesDelta: '+25.2%',
      optimalLagWeeks: 1,
      leadLagCorr: 0.82,
      grangerPValue: 0.004,
    },
    weeklySeries: {
      weeks: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'],
      buzzIndex: [40, 42, 50, 58, 64, 70, 76, 80, 78, 84, 90, 94],
      posSalesIndex: [38, 41, 47, 55, 61, 68, 74, 79, 77, 82, 88, 92],
    },
    leadLagProfile: {
      lags: ['L-2', 'L-1', 'L0', 'L+1', 'L+2', 'L+3', 'L+4'],
      correlations: [0.22, 0.38, 0.71, 0.82, 0.64, 0.41, 0.25],
      bestLagLabel: 'L+1 Minggu (r = 0.82, p = 0.004)',
    },
    forecast: {
      weeks: ['M7', 'M8', 'M9', 'M10', 'M11', 'M12', 'M13 (Prakiraan)', 'M14 (Prakiraan)'],
      actual: [74, 79, 77, 82, 88, 92, null, null],
      baseline: [70, 72, 73, 75, 77, 79, 80, 81],
      fusion: [73, 78, 77, 83, 87, 91, 95, 97],
      metrics: {
        baselineWape: '12.6%',
        fusionWape: '7.9%',
        wapeImprovement: '-37.3% relatif',
        smape: '7.4%',
        mase: '0.62',
      },
    },
    aspects: [
      {
        aspect: 'Rasa',
        mentions: 1450,
        positivePct: 78,
        neutralPct: 15,
        negativePct: 7,
        sampleInsight: 'Varian melati dingin & less sugar sangat disukai.',
      },
      {
        aspect: 'Ketersediaan',
        mentions: 920,
        positivePct: 74,
        neutralPct: 18,
        negativePct: 8,
        sampleInsight: 'Tersedia di hampir seluruh kulkas warung dan toko kelontong.',
      },
      {
        aspect: 'Harga',
        mentions: 680,
        positivePct: 69,
        neutralPct: 22,
        negativePct: 9,
        sampleInsight: 'Harga botol 350ml Rp 3.500 dinilai pas.',
      },
      {
        aspect: 'Kemasan',
        mentions: 340,
        positivePct: 65,
        neutralPct: 25,
        negativePct: 10,
        sampleInsight: 'Botol praktis untuk dibawa perjalanan.',
      },
      {
        aspect: 'Promo',
        mentions: 250,
        positivePct: 62,
        neutralPct: 28,
        negativePct: 10,
        sampleInsight: 'Promo beli 2 gratis 1 di minimarket lokal.',
      },
    ],
    earlySignals: [
      {
        id: 'sig-c1',
        region: 'Kota Semarang (Jawa Tengah)',
        zScore: 'z = +2.61',
        predictedLag: 'Potensi kenaikan dalam 1 minggu',
        severity: 'high',
        note: 'Gelombang cuaca panas memicu lonjakan diskusi minuman teh dingin.',
      },
    ],
    insightBullets: [
      'Merek C menunjukkan respons pasar tercepat (L+1 minggu, r = 0.82) karena sifat pembelian impulsif minuman dingin.',
      'Model fusi memangkas error prakiraan (WAPE) sebesar 37.3% dibanding baseline.',
    ],
    recommendations: [
      'Pastikan pasokan chiller/kulkas di wilayah Semarang dan Yogyakarta sebelum akhir pekan.',
    ],
  },
  merek_d: {
    key: 'merek_d',
    name: 'Merek D',
    category: 'Minuman Kemasan',
    subCategory: 'Minuman Isotonik',
    summary: {
      weeklyBuzz: 2480,
      buzzDelta: '+55.0%',
      netSentiment: 51,
      shareOfVoice: 16.5,
      posSalesUnits: 11200,
      salesDelta: '+12.1%',
      optimalLagWeeks: 2,
      leadLagCorr: 0.71,
      grangerPValue: 0.015,
    },
    weeklySeries: {
      weeks: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'],
      buzzIndex: [20, 22, 25, 29, 41, 56, 68, 72, 69, 75, 82, 88],
      posSalesIndex: [22, 23, 24, 26, 28, 35, 48, 57, 60, 62, 68, 73],
    },
    leadLagProfile: {
      lags: ['L-2', 'L-1', 'L0', 'L+1', 'L+2', 'L+3', 'L+4'],
      correlations: [0.14, 0.21, 0.39, 0.58, 0.71, 0.62, 0.37],
      bestLagLabel: 'L+2 Minggu (r = 0.71, p = 0.015)',
    },
    forecast: {
      weeks: ['M7', 'M8', 'M9', 'M10', 'M11', 'M12', 'M13 (Prakiraan)', 'M14 (Prakiraan)'],
      actual: [48, 57, 60, 62, 68, 73, null, null],
      baseline: [42, 45, 47, 49, 51, 53, 54, 55],
      fusion: [47, 56, 59, 63, 67, 72, 78, 82],
      metrics: {
        baselineWape: '16.9%',
        fusionWape: '10.4%',
        wapeImprovement: '-38.5% relatif',
        smape: '9.8%',
        mase: '0.71',
      },
    },
    aspects: [
      {
        aspect: 'Rasa',
        mentions: 890,
        positivePct: 74,
        neutralPct: 18,
        negativePct: 8,
        sampleInsight: 'Segar setelah olahraga lari dan bersepeda.',
      },
      {
        aspect: 'Ketersediaan',
        mentions: 740,
        positivePct: 35,
        neutralPct: 20,
        negativePct: 45,
        sampleInsight: 'Banyak konsumen mengeluh sulit dicari di warung kecil.',
      },
      {
        aspect: 'Harga',
        mentions: 450,
        positivePct: 52,
        neutralPct: 31,
        negativePct: 17,
        sampleInsight: 'Harga botol Rp 6.000 dirasa sedikit premium.',
      },
      {
        aspect: 'Promo',
        mentions: 240,
        positivePct: 68,
        neutralPct: 24,
        negativePct: 8,
        sampleInsight: 'Sponsorship event lari lokal sangat efektif.',
      },
      {
        aspect: 'Kemasan',
        mentions: 160,
        positivePct: 64,
        neutralPct: 28,
        negativePct: 8,
        sampleInsight: 'Varian 350ml lebih praktis untuk warung.',
      },
    ],
    earlySignals: [
      {
        id: 'sig-d1',
        region: 'Kota Yogyakarta & Sleman (DIY)',
        zScore: 'z = +3.12',
        predictedLag: 'Potensi kenaikan dalam 2 minggu',
        severity: 'high',
        note: 'Event lari komunitas & cuaca panas mendorong buzz isotonik.',
      },
    ],
    insightBullets: [
      'Merek D memiliki kesenjangan minat–penjualan paling lebar: buzz tumbuh +55%, namun ketersediaan di warung UMKM masih rendah (45% sentimen negatif).',
      'Ini adalah sinyal klasik peluang distribusi (high interest, low penetration).',
    ],
    recommendations: [
      'Perluas penetrasi kemasan 350ml ke warung sekitar jalur olahraga & kampus di DIY dan Malang.',
    ],
  },
  merek_e: {
    key: 'merek_e',
    name: 'Merek E',
    category: 'Minuman Kemasan',
    subCategory: 'Kopi Susu Botol RTD',
    summary: {
      weeklyBuzz: 1640,
      buzzDelta: '-6.8%',
      netSentiment: 12,
      shareOfVoice: 9.2,
      posSalesUnits: 9800,
      salesDelta: '-3.4%',
      optimalLagWeeks: 2,
      leadLagCorr: 0.54,
      grangerPValue: 0.048,
    },
    weeklySeries: {
      weeks: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'],
      buzzIndex: [58, 56, 54, 51, 49, 46, 44, 42, 41, 39, 38, 37],
      posSalesIndex: [54, 53, 52, 50, 48, 46, 45, 44, 43, 42, 41, 40],
    },
    leadLagProfile: {
      lags: ['L-2', 'L-1', 'L0', 'L+1', 'L+2', 'L+3', 'L+4'],
      correlations: [0.11, 0.19, 0.33, 0.46, 0.54, 0.42, 0.28],
      bestLagLabel: 'L+2 Minggu (r = 0.54, p = 0.048)',
    },
    forecast: {
      weeks: ['M7', 'M8', 'M9', 'M10', 'M11', 'M12', 'M13 (Prakiraan)', 'M14 (Prakiraan)'],
      actual: [45, 44, 43, 42, 41, 40, null, null],
      baseline: [46, 45, 45, 44, 44, 43, 43, 42],
      fusion: [45, 44, 43, 42, 41, 40, 39, 38],
      metrics: {
        baselineWape: '8.9%',
        fusionWape: '6.4%',
        wapeImprovement: '-28.1% relatif',
        smape: '6.1%',
        mase: '0.79',
      },
    },
    aspects: [
      {
        aspect: 'Harga',
        mentions: 580,
        positivePct: 32,
        neutralPct: 30,
        negativePct: 38,
        sampleInsight: 'Dianggap lebih mahal dibanding kopi susu sachet atau botolan baru.',
      },
      {
        aspect: 'Rasa',
        mentions: 510,
        positivePct: 54,
        neutralPct: 28,
        negativePct: 18,
        sampleInsight: 'Sebagian konsumen menilai terlalu manis.',
      },
      {
        aspect: 'Ketersediaan',
        mentions: 280,
        positivePct: 58,
        neutralPct: 27,
        negativePct: 15,
        sampleInsight: 'Stok masih tersedia di toko kelontong besar.',
      },
      {
        aspect: 'Promo',
        mentions: 170,
        positivePct: 40,
        neutralPct: 42,
        negativePct: 18,
        sampleInsight: 'Kurang aktivitas promosi dibanding Merek A & C.',
      },
      {
        aspect: 'Kemasan',
        mentions: 100,
        positivePct: 60,
        neutralPct: 30,
        negativePct: 10,
        sampleInsight: 'Tutup ulir praktis.',
      },
    ],
    earlySignals: [],
    insightBullets: [
      'Merek E mengalami perlambatan bertahap pada buzz (-6.8%) dan penjualan (-3.4%).',
      'Model fusi menangkap tren penurunan lebih akurat daripada baseline yang terlalu optimistis.',
    ],
    recommendations: [
      'Evaluasi strategi harga atau luncurkan kemasan ekonomis/promo bundling agar tidak kehilangan pangsa rak.',
    ],
  },
};

export const REGION_OPPORTUNITIES: RegionOpportunity[] = [
  {
    id: 'reg-sleman',
    city: 'Kab. Sleman',
    province: 'diy',
    outletCount: 42,
    isSuppressed: false,
    interestIndex: 84,
    salesPenetration: 76,
    quadrant: 'Pasar Matang',
    topBrand: 'Merek A & Merek C',
  },
  {
    id: 'reg-jogja',
    city: 'Kota Yogyakarta',
    province: 'diy',
    outletCount: 28,
    isSuppressed: false,
    interestIndex: 88,
    salesPenetration: 41,
    quadrant: 'Peluang Distribusi',
    topBrand: 'Merek D (Isotonik)',
  },
  {
    id: 'reg-kulonprogo',
    city: 'Kab. Kulon Progo',
    province: 'diy',
    outletCount: 3,
    isSuppressed: true,
    interestIndex: 52,
    salesPenetration: 18,
    quadrant: 'Niche / Tumbuh',
    topBrand: 'Digabung ke DIY',
  },
  {
    id: 'reg-solo',
    city: 'Kota Surakarta (Solo)',
    province: 'jateng',
    outletCount: 31,
    isSuppressed: false,
    interestIndex: 81,
    salesPenetration: 34,
    quadrant: 'Peluang Distribusi',
    topBrand: 'Merek A (Kopi Susu)',
  },
  {
    id: 'reg-semarang',
    city: 'Kota Semarang',
    province: 'jateng',
    outletCount: 36,
    isSuppressed: false,
    interestIndex: 79,
    salesPenetration: 72,
    quadrant: 'Pasar Matang',
    topBrand: 'Merek C (Teh Kemasan)',
  },
  {
    id: 'reg-klaten',
    city: 'Kab. Klaten',
    province: 'jateng',
    outletCount: 4,
    isSuppressed: true,
    interestIndex: 47,
    salesPenetration: 22,
    quadrant: 'Niche / Tumbuh',
    topBrand: 'Digabung ke Jawa Tengah',
  },
  {
    id: 'reg-malang',
    city: 'Kab. & Kota Malang',
    province: 'jatim',
    outletCount: 24,
    isSuppressed: false,
    interestIndex: 86,
    salesPenetration: 39,
    quadrant: 'Peluang Distribusi',
    topBrand: 'Merek A & Merek D',
  },
  {
    id: 'reg-surabaya',
    city: 'Kota Surabaya',
    province: 'jatim',
    outletCount: 18,
    isSuppressed: false,
    interestIndex: 74,
    salesPenetration: 68,
    quadrant: 'Pasar Matang',
    topBrand: 'Merek B & Merek C',
  },
];

export const PRODUCT_NORM_SAMPLES: ProductNormSample[] = [
  {
    id: 'pn-1',
    rawName: 'kopi mrek a susu sct',
    normalized: 'Kopi Sachet | Merek A | Kopi Susu | 1 Sachet',
    brand: 'Merek A',
    confidence: 0.96,
    method: 'Kamus',
    status: 'Verified',
  },
  {
    id: 'pn-2',
    rawName: 'MRK C TEH BTL 350',
    normalized: 'Minuman Kemasan | Merek C | Teh Melati | 350ml',
    brand: 'Merek C',
    confidence: 0.93,
    method: 'Fuzzy (rapidfuzz)',
    status: 'Verified',
  },
  {
    id: 'pn-3',
    rawName: 'k0pi b htm 1rtg',
    normalized: 'Kopi Sachet | Merek B | Kopi Hitam | 1 Renteng (10)',
    brand: 'Merek B',
    confidence: 0.89,
    method: 'Fuzzy (rapidfuzz)',
    status: 'Verified',
  },
  {
    id: 'pn-4',
    rawName: 'isotonik d btl kcl',
    normalized: 'Minuman Kemasan | Merek D | Isotonik | 350ml',
    brand: 'Merek D',
    confidence: 0.74,
    method: 'LLM Fallback',
    status: 'Needs Review',
  },
  {
    id: 'pn-5',
    rawName: 'kpsusu e rtd dingin',
    normalized: 'Minuman Kemasan | Merek E | Kopi Susu RTD | 250ml',
    brand: 'Merek E',
    confidence: 0.71,
    method: 'LLM Fallback',
    status: 'Needs Review',
  },
];
