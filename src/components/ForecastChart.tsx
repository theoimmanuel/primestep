'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  type ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

interface ForecastChartProps {
  weeks: string[];
  actual: (number | null)[];
  baseline: number[];
  fusion: number[];
}

export function ForecastChart({ weeks, actual, baseline, fusion }: ForecastChartProps) {
  const data = {
    labels: weeks,
    datasets: [
      {
        label: 'Penjualan Aktual POS',
        data: actual,
        borderColor: '#E5E9F0',
        backgroundColor: '#E5E9F0',
        borderWidth: 2.5,
        pointRadius: 3.5,
        tension: 0.3,
        spanGaps: false,
      },
      {
        label: 'Baseline (Tanpa Media)',
        data: baseline,
        borderColor: '#6C788B',
        backgroundColor: '#6C788B',
        borderWidth: 2,
        borderDash: [5, 5],
        pointRadius: 3,
        tension: 0.3,
      },
      {
        label: 'Model Fusi (POS + Media)',
        data: fusion,
        borderColor: '#6CA892',
        backgroundColor: '#6CA892',
        borderWidth: 2.5,
        pointRadius: 3.5,
        tension: 0.3,
      },
    ],
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        align: 'end',
        labels: {
          color: '#B4BECC',
          boxWidth: 10,
          boxHeight: 10,
          usePointStyle: true,
          font: { size: 11 },
        },
      },
      tooltip: {
        backgroundColor: '#0E131A',
        titleColor: '#ECEFF4',
        bodyColor: '#D8DEE9',
        borderColor: '#2E3B4E',
        borderWidth: 1,
        padding: 10,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(36, 47, 63, 0.45)' },
        ticks: { color: '#9AA5B4', font: { size: 10 } },
      },
      y: {
        grid: { color: 'rgba(36, 47, 63, 0.45)' },
        ticks: { color: '#9AA5B4', font: { size: 11 } },
      },
    },
  };

  return (
    <div className="relative w-full h-56">
      <Line data={data} options={options} />
    </div>
  );
}
