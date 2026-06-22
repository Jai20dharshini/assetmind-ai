'use client';
import { useDashboardStore } from '@/store/dashboardStore';
import { AssetTable } from '@/components/tables/AssetTable';
import { X, FileCode, Hammer, History } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AssetsPage() {
  const { selectedAssetId, setSelectedAssetId, assets } = useDashboardStore();
  const selectedAsset = assets.find(a => a.id === selectedAssetId);

  return (
    <div className="space-y-6 relative h-full">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold font-mono tracking-tight text-white uppercase">Physical Infrastructure Ledger</h2>
          <p className="text-xs font-mono text-slate-500">Cross-reference plant telemetry coordinates with deep vector nodes</p>
        </div>
      </div>

      <AssetTable />

      <AnimatePresence>
        {selectedAsset && (
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 w-[450px] h-full bg-slate-950/95 backdrop-blur-2xl border-l border-slate-800 p-6 z-50 shadow-[ -10px_0_30px_rgba(0,0,0,0.5)] flex flex-col justify-between"
          >
            <div className="space-y-6 overflow-y-auto h-full pr-2 custom-scrollbar">
              <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] font-mono font-black text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 uppercase">
                    {selectedAsset.id}
                  </span>
                  <h3 className="text-base font-bold text-white mt-2 font-sans">{selectedAsset.name}</h3>
                </div>
                <button onClick={() => setSelectedAssetId(null)} className="text-slate-400 hover:text-white p-1 rounded-lg border border-slate-800 bg-slate-900/40">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 bg-slate-900/40 border border-slate-800 rounded-xl space-y-2">
                <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Live State Mapping</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-300 font-medium">Computed Health Index</span>
                  <span className="text-lg font-mono font-black text-white">{selectedAsset.healthScore}%</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-rose-500 to-cyan-400 h-full" style={{ width: `${selectedAsset.healthScore}%` }} />
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 text-purple-400" /> Maintenance Records
                </h4>
                <div className="space-y-2">
                  {selectedAsset.history.map((h, i) => (
                    <div key={i} className="p-3 bg-slate-950/40 border border-slate-900 rounded-lg text-xs font-sans space-y-1">
                      <div className="flex justify-between font-mono text-[10px] text-slate-500">
                        <span>{h.date}</span>
                        <span className="text-slate-400">{h.technician}</span>
                      </div>
                      <p className="text-slate-300">{h.action}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                  <FileCode className="w-3.5 h-3.5 text-cyan-400" /> Embedded Documentation
                </h4>
                <div className="space-y-1.5">
                  {selectedAsset.manuals.map((m, i) => (
                    <div key={i} className="p-2.5 bg-slate-900/20 border border-slate-800/60 rounded-lg text-xs font-mono text-slate-300 flex items-center gap-2 hover:bg-slate-900/60 transition-colors cursor-pointer">
                      <FileCode className="w-4 h-4 text-slate-500" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="border-t border-slate-800 pt-4 mt-4">
              <button className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold text-xs rounded-xl transition-colors tracking-wide uppercase shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                Initialize Dynamic Diagnostic Sweep
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}