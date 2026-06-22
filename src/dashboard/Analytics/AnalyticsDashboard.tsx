import React from 'react';
import { useAnalytics } from './useAnalytics';
import { FailureTrendChart } from './FailureTrendChart';
import { DowntimeChart } from './DowntimeChart';
import { BarChart3, Clock, Flame, Zap } from 'lucide-react';

export const AnalyticsDashboard: React.FC = () => {
  const { data, metrics } = useAnalytics();

  return (
    <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-800 rounded-xl p-5 flex flex-col gap-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800/60 pb-4">
        <div>
          <h3 className="text-sm font-bold tracking-wider text-slate-300 uppercase flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" /> Deep Analytics Engine
          </h3>
          <p className="text-[11px] text-slate-500 font-mono mt-0.5">Historical windows paired with generative failure mapping</p>
        </div>

        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-slate-950/60 border border-slate-900 px-3 py-1.5 rounded-lg">
            <Clock className="w-4 h-4 text-purple-400" />
            <div>
              <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-500 block">MTBF</span>
              <span className="text-xs font-bold font-mono text-white">{metrics.mtbf}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-950/60 border border-slate-900 px-3 py-1.5 rounded-lg">
            <Flame className="w-4 h-4 text-rose-400" />
            <div>
              <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-500 block">MTTR</span>
              <span className="text-xs font-bold font-mono text-white">{metrics.mttr}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-950/60 border border-slate-900 px-3 py-1.5 rounded-lg">
            <Zap className="w-4 h-4 text-emerald-400" />
            <div>
              <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-500 block">Fleet Yield</span>
              <span className="text-xs font-bold font-mono text-white">{metrics.efficiency}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase block font-mono">
            Failure Mapping vs Risk Curve
          </span>
          <FailureTrendChart data={data} />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase block font-mono">
            Down-cycle Operational Hour Analysis
          </span>
          <DowntimeChart data={data} />
        </div>
      </div>
    </div>
  );
};