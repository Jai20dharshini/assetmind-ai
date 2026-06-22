import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useRecommendations } from './useRecommendations';
import { RecommendationCard } from './RecommendationCard';
import { Sparkles } from 'lucide-react';

export const RecommendationPanel: React.FC = () => {
  const { recommendations } = useRecommendations();

  return (
    <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-800 rounded-xl p-5 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold tracking-wider text-slate-300 uppercase flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400 fill-purple-400/20" /> AI Agent Diagnostics & Actions
        </h3>
        <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
      </div>

      <div className="space-y-3 overflow-y-auto flex-1 pr-1 custom-scrollbar max-h-[510px]">
        <AnimatePresence mode="popLayout">
          {recommendations.map((rec) => (
            <RecommendationCard key={rec.id} rec={rec} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};