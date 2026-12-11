'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  type ChartOptions,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

interface LeadLagChartProps {
  lags: string[];
  correlations: number[];
  optimalLagWeeks: number;
}

export function LeadLagChart({ lags, correlations, optimalLagWeeks }: LeadLagChartProps) {
  const optimalLabel = `L+${optimalLagWeeks}`;

  const data = {
    labels: lags,
    datasets: [
      {
        label: 'Cross-Correlation (r)',
        data: correlations,
        backgroundColor: lags.map((l) =>
          l === optimalLabel ? 'rgba(108, 168, 146, 0.78)' : 'rgba(122, 162, 212, 0.35)'
        ),
        borderColor: lags.map((l) => (l === optimalLabel ? '#6CA892' : '#7AA2D4')),
        borderWidth: 1.5,
        borderRadius: 6,
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0E131A',
        titleColor: '#ECEFF4',
        bodyColor: '#D8DEE9',
        borderColor: '#2E3B4E',
        borderWidth: 1,
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) => ` Korelasi (r): ${ctx.parsed.y}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#9AA5B4', font: { size: 11 } },
      },
      y: {
        beginAtZero: true,
        max: 1,
        grid: { color: 'rgba(36, 47, 63, 0.5)' },
        ticks: { color: '#9AA5B4', font: { size: 11 } },
      },
    },
  };

  return (
    <div className="relative w-full h-52">
      <Bar data={data} options={options} />
    </div>
  );
}
