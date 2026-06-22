import React from 'react';
import { motion } from 'framer-motion';
import { Recommendation } from './useRecommendations';
import { BrainCircuit, Cpu, Zap } from 'lucide-react';

interface RecommendationCardProps {
  rec: Recommendation;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ rec }) => {
  const priorityStyles = {
    Low: 'border-slate-800 text-slate-400 bg-slate-900/40',
    Medium: 'border-cyan-500/20 text-cyan-400 bg-cyan-500/5',
    High: 'border-amber-500/20 text-amber-400 bg-amber-500/5',
    Critical: 'border-rose-500/30 text-rose-400 bg-rose-500/10 animate-pulse-subtle'
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={`p-4 rounded-xl border flex flex-col gap-3 backdrop-blur-md relative overflow-hidden ${priorityStyles[rec.priority]}`}
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-slate-950/60 border border-slate-800 text-purple-400">
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <div>
            <h4 className="text-xs font-black tracking-wider text-white font-mono">{rec.assetName}</h4>
            <span className="text-[9px] text-slate-400 font-mono block">{rec.timestamp}</span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-black uppercase font-mono px-2 py-0.5 rounded border bg-slate-950/60">
            {rec.priority}
          </span>
          <div className="flex items-center gap-1 mt-1 text-[10px] text-purple-300 font-mono">
            <BrainCircuit className="w-3 h-3" />
            <span>{rec.confidenceScore}% Agent Fit</span>
          </div>
        </div>
      </div>

      <div className="text-xs space-y-1.5 bg-slate-950/30 p-2.5 rounded-lg border border-slate-900/60">
        <p className="text-slate-300 leading-relaxed font-sans">
          <span className="text-[10px] uppercase font-bold text-rose-400/80 tracking-wider block font-mono">Anomaly Log:</span>
          {rec.issueDetected}
        </p>
        <p className="text-slate-200 font-medium leading-relaxed border-t border-slate-800/40 pt-1.5 font-sans">
          <span className="text-[10px] uppercase font-bold text-cyan-400/80 tracking-wider block font-mono">Prescriptive Strategy:</span>
          {rec.suggestedAction}
        </p>
      </div>

      <div className="flex justify-end gap-2 mt-1">
        <button className="px-2.5 py-1 text-[10px] font-bold text-slate-400 hover:text-white transition-colors uppercase font-mono bg-slate-950/40 rounded border border-slate-800">
          Dismiss
        </button>
        <button className="px-2.5 py-1 text-[10px] font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors rounded uppercase font-mono flex items-center gap-1 shadow-[0_0_10px_rgba(34,211,238,0.3)]">
          <Zap className="w-3 h-3 fill-current" /> Execute Script
        </button>
      </div>
    </motion.div>
  );
};