import React from 'react';
import { AssetHealthChart } from './AssetHealthChart';
import { useAssetHealth } from './useAssetHealth';
import { AlertTriangle, ShieldCheck } from 'lucide-react';

export const AssetHealthCard: React.FC = () => {
  const { distribution, riskyAssets } = useAssetHealth();

  return (
    <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-800 rounded-xl p-5 flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold tracking-wider text-slate-300 uppercase flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" /> Operational Fleet Health
          </h3>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            Live Diagnostics
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 border-b border-slate-800 pb-4 mb-4">
          {distribution.map((d) => (
            <div key={d.name} className="bg-slate-950/40 p-2 rounded-lg border border-slate-900">
              <span className="text-[10px] text-slate-400 font-medium block">{d.name}</span>
              <span className="text-lg font-bold font-mono text-white" style={{ color: d.color }}>{d.value}</span>
            </div>
          ))}
        </div>

        <AssetHealthChart data={distribution} />
      </div>

      <div className="mt-4">
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
          <AlertTriangle className="w-3 h-3 text-amber-400" /> AI High Risk Matrix
        </h4>
        <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1 custom-scrollbar">
          {riskyAssets.map((asset) => (
            <div 
              key={asset.id} 
              className={`p-2.5 rounded-lg border flex items-center justify-between bg-slate-950/50 ${
                asset.status === 'critical' ? 'border-rose-500/20 shadow-[inset_0_0_8px_rgba(239,68,68,0.05)]' : 'border-amber-500/20'
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-200 font-mono">{asset.name}</span>
                  <span className="text-[9px] text-slate-500 uppercase px-1 bg-slate-900 border border-slate-800 rounded">
                    {asset.type}
                  </span>
                </div>
                <div className="flex gap-3 mt-1 text-[10px] text-slate-400 font-mono">
                  <span>Temp: <strong className="text-slate-300">{asset.metrics.temperature}</strong></span>
                  <span>Vib: <strong className="text-slate-300">{asset.metrics.vibration}</strong></span>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-xs font-mono font-black ${asset.status === 'critical' ? 'text-rose-400' : 'text-amber-400'}`}>
                  {asset.failureProbability}%
                </span>
                <span className="block text-[8px] uppercase tracking-wider text-slate-500 font-semibold">Fail Risk</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};