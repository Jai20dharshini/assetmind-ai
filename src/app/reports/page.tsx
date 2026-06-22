'use client';
import { DowntimeChart } from '@/components/charts/DowntimeChart';
import { FailureTrendChart } from '@/components/charts/FailureTrendChart';
import { FileDown, FilePieChart, Database, TrendingUp } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold font-mono tracking-tight text-white uppercase">Deep Tactical Engineering Analytics</h2>
          <p className="text-xs font-mono text-slate-500">Consolidated analytics reports covering core operational indicators and efficiency logs</p>
        </div>
        <div className="flex gap-2 font-mono text-xs">
          <button className="px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-xl transition-all flex items-center gap-2">
            <FileDown className="w-4 h-4" /> Export CSV Data
          </button>
          <button className="px-3 py-2 bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 rounded-xl transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <FilePieChart className="w-4 h-4" /> Export PDF Dossier
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
        <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Mean Time Between Failures (MTBF)</span>
          <span className="text-2xl font-black text-white">284.5 Hrs</span>
          <span className="text-[10px] text-emerald-400 block">+14.2 Hrs improvement curve</span>
        </div>
        <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Mean Time To Repair (MTTR)</span>
          <span className="text-2xl font-black text-white">1.4 Hrs</span>
          <span className="text-[10px] text-emerald-400 block">-18 mins optimization trend</span>
        </div>
        <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Aggregate Fleet Production Yield</span>
          <span className="text-2xl font-black text-white">98.4%</span>
          <span className="text-[10px] text-slate-400 block">Maintained within nominal guidelines</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl">
          <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-4">Down-cycle Analysis Window</h3>
          <DowntimeChart />
        </div>
        <div className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl">
          <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-4">ML Failure Curve Optimization Model</h3>
          <FailureTrendChart />
        </div>
      </div>
    </div>
  );
}