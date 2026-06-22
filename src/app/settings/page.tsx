import { Settings, Shield, Sliders, Database, UserCheck } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-bold font-mono tracking-tight text-white uppercase">Platform Configuration Center</h2>
        <p className="text-xs font-mono text-slate-500">Manage vector pipeline weights, clearance thresholds, and live agent configurations</p>
      </div>

      <div className="border border-slate-800 rounded-xl bg-slate-900/10 backdrop-blur-xl divide-y divide-slate-800/60 overflow-hidden font-mono text-xs">
        <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="flex items-center gap-3">
            <Database className="w-5 h-5 text-cyan-400" />
            <div>
              <h3 className="font-bold text-slate-200">Vector Knowledge Vault Routing</h3>
              <p className="text-[10px] text-slate-500 font-sans mt-0.5">ChromaDB indexing configuration parameters</p>
            </div>
          </div>
          <div className="md:col-span-2 flex justify-end">
            <select className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-cyan-500/50">
              <option>ChromaDB Remote Server Cluster Alpha</option>
              <option>Local In-Memory Failover Bank</option>
            </select>
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="flex items-center gap-3">
            <Sliders className="w-5 h-5 text-purple-400" />
            <div>
              <h3 className="font-bold text-slate-200">Generative Model Weights</h3>
              <p className="text-[10px] text-slate-500 font-sans mt-0.5">Adjust model adherence parameters</p>
            </div>
          </div>
          <div className="md:col-span-2 flex items-center justify-end gap-4">
            <span className="text-[10px] text-slate-500">Deterministic Truth</span>
            <input type="range" min="0" max="100" defaultValue="15" className="w-48 accent-cyan-400 bg-slate-950 border border-slate-800 h-1.5 rounded-lg" />
            <span className="text-[10px] text-slate-400">0.15</span>
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-rose-400" />
            <div>
              <h3 className="font-bold text-slate-200">Cryptographic Site Clearances</h3>
              <p className="text-[10px] text-slate-500 font-sans mt-0.5">Role-based access matrix settings</p>
            </div>
          </div>
          <div className="md:col-span-2 flex justify-end gap-2">
            <span className="px-2 py-1 bg-slate-950 border border-slate-900 rounded text-slate-400">Admin</span>
            <span className="px-2 py-1 bg-slate-950 border border-slate-900 rounded text-slate-400">Plant Manager</span>
            <span className="px-2 py-1 bg-slate-950 border border-slate-900 rounded text-cyan-400 border-cyan-500/20 bg-cyan-500/5 font-bold">Engineer Cleared</span>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold text-xs rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)] uppercase tracking-wider">
          Apply System Matrix Updates
        </button>
      </div>
    </div>
  );
}