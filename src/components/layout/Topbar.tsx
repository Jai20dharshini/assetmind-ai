import { Terminal, Shield, Cpu, Activity } from 'lucide-react';

export const Topbar = () => {
  return (
    <header className="w-full border-b border-slate-800/80 bg-slate-950/40 backdrop-blur-md px-6 py-4 flex justify-between items-center z-40 relative">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.3)]">
          <Shield className="w-4 h-4 text-white" />
        </div>
        <div>
          <h1 className="text-sm font-black font-mono tracking-wider text-white uppercase flex items-center gap-1.5">
            ASSETMIND AI <span className="text-[10px] bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-1 rounded">OS V4.8</span>
          </h1>
          <p className="text-[9px] font-mono uppercase tracking-widest text-slate-500">Autonomous Plant Knowledge Grid</p>
        </div>
      </div>
      <div className="flex items-center gap-4 text-xs font-mono">
        <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800 px-3 py-1.5 rounded-lg text-slate-400">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          <span>Graph Network Synchronized</span>
        </div>
      </div>
    </header>
  );
};