'use client';
import { mockMaintenance } from '@/services/mockMaintenance';
import { FailureTrendChart } from '@/components/charts/FailureTrendChart';
import { AlertTriangle, ShieldCheck, Zap } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold font-mono tracking-tight text-white uppercase">Predictive Diagnostics Matrix</h2>
        <p className="text-xs font-mono text-slate-500">ML pattern monitoring of breakdown vectors and mechanical remaining useful life (RUL)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl">
          <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-4">Historical vs ML Predicted Breakdown Anomaly Rates</h3>
          <FailureTrendChart />
        </div>
        <div className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-3">RUL Risk Stratification</h3>
            <div className="space-y-3">
              <div className="p-3 bg-rose-500/5 border border-rose-500/20 rounded-lg flex justify-between items-center">
                <span className="text-xs font-mono text-rose-400 font-bold uppercase">Critical Phase (0-7 Days)</span>
                <span className="text-sm font-mono font-black text-white">1 Unit</span>
              </div>
              <div className="p-3 bg-amber-500/5 border border-amber-500/20 rounded-lg flex justify-between items-center">
                <span className="text-xs font-mono text-amber-400 font-bold uppercase">Warning Phase (8-30 Days)</span>
                <span className="text-sm font-mono font-black text-white">1 Unit</span>
              </div>
              <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-lg flex justify-between items-center">
                <span className="text-xs font-mono text-emerald-400 font-bold uppercase">Nominal Operating Phase</span>
                <span className="text-sm font-mono font-black text-white">2 Units</span>
              </div>
            </div>
          </div>
          <p className="text-[10px] font-mono text-slate-500 mt-4 leading-relaxed">
            * Models re-train continuously against structural acoustic wave transformations from telemetry sensors.
          </p>
        </div>
      </div>

      <div className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl space-y-4">
        <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider">AI-Generated Proactive Intervention Directives</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockMaintenance.map((m) => (
            <div key={m.assetId} className={`p-4 rounded-xl border bg-slate-950/40 space-y-3 flex flex-col justify-between ${
              m.failureProbability > 80 ? 'border-rose-500/30 shadow-[0_0_15px_rgba(244,63,94,0.05)]' :
              m.failureProbability > 50 ? 'border-amber-500/20' : 'border-slate-800'
            }`}>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-black text-white">{m.assetId}</span>
                  <span className={`text-xs font-mono font-black ${m.failureProbability > 80 ? 'text-rose-400' : m.failureProbability > 50 ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {m.failureProbability}% Risk
                  </span>
                </div>
                <div className="text-[10px] font-mono text-slate-500">
                  Estimated RUL: <strong className="text-slate-300 font-bold">{m.rulDays} Operating Days</strong>
                </div>
                <p className="text-xs text-slate-300 font-sans leading-relaxed pt-1 border-t border-slate-900">
                  <span className="text-[9px] uppercase font-mono font-bold block text-purple-400">Mode Match: {m.failureMode}</span>
                  {m.recommendedAction}
                </p>
              </div>
              <button className={`w-full py-1.5 mt-2 rounded-lg font-mono text-[10px] font-bold uppercase transition-colors border ${
                m.failureProbability > 50 ? 'bg-cyan-500 text-slate-950 border-transparent hover:bg-cyan-400' : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}>
                Deploy Task Authorization
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}