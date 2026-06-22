import React from 'react';
import { KPIGrid } from './KPISection/KPIGrid';
import { AssetHealthCard } from './AssetHealth/AssetHealthCard';
import { RecommendationPanel } from './Recommendations/RecommendationPanel';
import { AlertCenter } from './Alerts/AlertCenter';
import { AnalyticsDashboard } from './Analytics/AnalyticsDashboard';
import { Terminal, Shield } from 'lucide-react';

export const AssetMindDashboard: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-black text-slate-100 p-4 sm:p-6 lg:p-8 flex flex-col gap-6 selection:bg-cyan-500/30 selection:text-white antialiased font-sans">
      
      {/* Control Room Top Header HUD */}
      <header className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4 backdrop-blur-md sticky top-0 z-50 bg-slate-950/40">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            <Shield className="w-5 h-5 text-white stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-wider uppercase text-white bg-clip-text">
              AssetMind AI <span className="text-xs font-mono font-bold px-1.5 py-0.5 rounded ml-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">CORE v4.8</span>
            </h1>
            <p className="text-[10px] uppercase tracking-widest font-mono text-slate-500 mt-0.5">
              Autonomous Industrial Fleet Operation Matrix
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="flex items-center gap-1.5 bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-lg shadow-inner text-slate-400">
            <Terminal className="w-3.5 h-3.5 text-purple-400" />
            <span>Agent Server Status:</span>
            <span className="text-emerald-400 font-bold uppercase animate-pulse">Sync Active</span>
          </div>
          <span className="hidden md:inline text-slate-600">|</span>
          <span className="hidden md:inline text-slate-500 font-semibold bg-slate-900 border border-slate-800 px-2.5 py-1.5 rounded-lg">
            SYS_LOC: HYD_SEC_09
          </span>
        </div>
      </header>

      {/* Grid Matrix Layout */}
      <main className="flex-1 flex flex-col gap-6">
        {/* Row 1: Key Performance Indicators */}
        <section aria-label="Key Performance Indicators">
          <KPIGrid />
        </section>

        {/* Row 2: Diagnostics Modules split */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch" aria-label="Live Diagnostic Modules">
          <div className="lg:col-span-1">
            <AssetHealthCard />
          </div>
          <div className="lg:col-span-1">
            <RecommendationPanel />
          </div>
          <div className="lg:col-span-1">
            <AlertCenter />
          </div>
        </section>

        {/* Row 3: Industrial Data Analytics */}
        <section aria-label="Deep Data Engine Charts">
          <AnalyticsDashboard />
        </section>
      </main>
    </div>
  );
};

export default AssetMindDashboard;