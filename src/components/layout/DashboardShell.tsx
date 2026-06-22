import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export const DashboardShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-white antialiased">
      <Topbar />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8 custom-scrollbar bg-gradient-to-br from-slate-950 via-slate-900 to-black">
          {children}
        </main>
      </div>
    </div>
  );
};