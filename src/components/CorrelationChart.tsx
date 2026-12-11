'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  type ChartOptions,
  type ScriptableContext,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

interface CorrelationChartProps {
  labels: string[];
  mediaSeries: number[];
  posSeries: number[];
}

export function CorrelationChart({
  labels,
  mediaSeries,
  posSeries,
}: CorrelationChartProps) {
  const data = {
    labels,
    datasets: [
      {
        label: 'Indeks Buzz Media',
        data: mediaSeries,
        borderColor: '#7AA2D4',
        backgroundColor: (context: ScriptableContext<'line'>) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return 'rgba(122, 162, 212, 0.12)';
          const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          gradient.addColorStop(0, 'rgba(122, 162, 212, 0.20)');
          gradient.addColorStop(1, 'rgba(122, 162, 212, 0.0)');
          return gradient;
        },
        borderWidth: 2,
        borderDash: [5, 5],
        pointBackgroundColor: '#7AA2D4',
        pointBorderColor: '#0E131A',
        pointBorderWidth: 2,
        pointRadius: 3.5,
        pointHoverRadius: 5.5,
        tension: 0.35,
        fill: true,
      },
      {
        label: 'Indeks Penjualan POS UMKM',
        data: posSeries,
        borderColor: '#6CA892',
        backgroundColor: (context: ScriptableContext<'line'>) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return 'rgba(108, 168, 146, 0.12)';
          const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          gradient.addColorStop(0, 'rgba(108, 168, 146, 0.18)');
          gradient.addColorStop(1, 'rgba(108, 168, 146, 0.0)');
          return gradient;
        },
        borderWidth: 2.5,
        pointBackgroundColor: '#6CA892',
        pointBorderColor: '#0E131A',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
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
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(36, 47, 63, 0.5)' },
        ticks: { color: '#9AA5B4', font: { size: 11 } },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(36, 47, 63, 0.5)' },
        ticks: { color: '#9AA5B4', font: { size: 11 } },
      },
    },
  };

  return (
    <div className="relative w-full h-64 sm:h-72">
      <Line data={data} options={options} />
    </div>
  );
}
