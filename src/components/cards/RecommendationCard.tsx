import { Recommendation } from '@/services/mockRecommendations';
import { BrainCircuit, ShieldAlert, Cpu } from 'lucide-react';

export const RecommendationCard = ({ rec }: { rec: Recommendation }) => {
  const priorityConfig = {
    low: 'border-slate-800 text-slate-400',
    medium: 'border-cyan-500/20 text-cyan-400 bg-cyan-500/5',
    high: 'border-amber-500/20 text-amber-400 bg-amber-500/5',
    critical: 'border-rose-500/30 text-rose-400 bg-rose-500/10 animate-pulse',
  };

  return (
    <div className={`p-4 rounded-xl border flex flex-col gap-2 bg-slate-950/40 backdrop-blur-md ${priorityConfig[rec.priority]}`}>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-mono font-bold text-white">{rec.assetId}</span>
        </div>
        <span className="text-[9px] uppercase font-mono px-2 py-0.5 rounded border bg-slate-950/80 tracking-widest text-slate-400">
          {rec.agent}
        </span>
      </div>
      <p className="text-xs text-slate-300 leading-relaxed">{rec.text}</p>
    </div>
  );
};