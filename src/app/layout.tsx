import '@/app/globals.css';
import { DashboardShell } from '@/components/layout/DashboardShell';

export const metadata = {
  title: 'AssetMind AI - Operations Command Center',
  description: 'Enterprise-grade industrial knowledge retrieval dashboard infrastructure.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 font-sans">
        <DashboardShell>{children}</DashboardShell>
      </body>
    </html>
  );
}