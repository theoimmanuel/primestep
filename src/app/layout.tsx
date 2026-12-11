import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'Data Analytics Dashboard — Intelijen Pasar Media Sosial & POS UMKM',
  description:
    'Intelijen Pasar Berbasis Fusi Analitik Media Sosial dan Data Penjualan Agregat Point of Sales UMKM untuk Strategi Pemasaran Pemilik Merek (Market Intelligence through Fusion of Social Media Analytics and Aggregated SME Point-of-Sales Data for Brand Marketing Strategy).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body
        className={`${poppins.className} min-h-screen flex flex-col antialiased selection:bg-[#5E81AC]/30 selection:text-[#D8DEE9]`}
      >
        {children}
      </body>
    </html>
  );
}
