import { mockCompliance } from '@/services/mockCompliance';
import { ComplianceTable } from '@/components/tables/ComplianceTable';
import { FileBadge, ShieldCheck, CheckCircle2, Clipboard } from 'lucide-react';

export default function CompliancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold font-mono tracking-tight text-white uppercase">Regulatory Compliance Enforcement</h2>
        <p className="text-xs font-mono text-slate-500">Automated legal scanning over open operational documentation bank data</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {mockCompliance.map((f) => (
          <div key={f.id} className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-500/5 to-transparent pointer-events-none" />
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xs font-mono font-black text-white uppercase">{f.id}</h3>
                <p className="text-[10px] text-slate-500 font-sans mt-0.5">{f.name}</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase border ${
                f.riskLevel === 'low' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                f.riskLevel === 'medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                'bg-rose-500/10 text-rose-400 border-rose-500/20'
              }`}>
                {f.riskLevel} Risk
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono">
              <div className="p-2.5 bg-slate-950/60 border border-slate-900 rounded-lg">
                <span className="text-[9px] text-slate-500 block uppercase">Audit Score</span>
                <span className="text-lg font-black text-white">{f.score}%</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 border border-slate-900 rounded-lg">
                <span className="text-[9px] text-slate-500 block uppercase">Readiness</span>
                <span className="text-lg font-black text-white">{f.readiness}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-2">
          <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider">Discovered Non-Compliance Findings Matrix</h3>
          <ComplianceTable />
        </div>
        <div className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl space-y-4">
          <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
            <Clipboard className="w-4 h-4 text-purple-400" /> Evidentiary Certification Pipeline
          </h3>
          <p className="text-xs text-slate-300 font-sans leading-relaxed">
            Compile fully traceable cryptographic packages validating local site compliance against operational variables.
          </p>
          <div className="space-y-2 pt-2 border-t border-slate-900">
            <button className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-mono text-xs rounded-xl transition-colors uppercase tracking-wide">
              Compile OISD Verification Manifest
            </button>
            <button className="w-full py-2 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-mono text-xs rounded-xl transition-colors uppercase tracking-wide font-bold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
              Authorize Global Audit Package
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}