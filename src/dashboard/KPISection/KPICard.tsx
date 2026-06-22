import React from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, LineChart, Line } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { KPIMetric } from './useKPIData';

interface KPICardProps {
  metric: KPIMetric;
  icon: React.ReactNode;
  glowColor: 'cyan' | 'purple' | 'emerald' | 'rose';
}

export const KPICard: React.FC<KPICardProps> = ({ metric, icon, glowColor }) => {
  const glowStyles = {
    cyan: 'hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] border-cyan-500/20',
    purple: 'hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] border-purple-500/20',
    emerald: 'hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] border-emerald-500/20',
    rose: 'hover:shadow-[0_0_20px_rgba(244,63,94,0.15)] border-rose-500/20',
  };

  const textGlow = {
    cyan: 'text-cyan-400 drop-shadow-[0_0_6px_rgba(6,182,212,0.5)]',
    purple: 'text-purple-400 drop-shadow-[0_0_6px_rgba(168,85,247,0.5)]',
    emerald: 'text-emerald-400 drop-shadow-[0_0_6px_rgba(16,185,129,0.5)]',
    rose: 'text-rose-400 drop-shadow-[0_0_6px_rgba(244,63,94,0.5)]',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`backdrop-blur-xl bg-slate-900/40 border p-5 rounded-xl flex flex-col justify-between h-40 transition-all duration-300 ${glowStyles[glowColor]}`}
    >
      <div className="flex justify-between items-start">
        <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
          {metric.title}
        </span>
        <div className={`p-2 rounded-lg bg-slate-800/60 border border-slate-700/50 ${textGlow[glowColor]}`}>
          {icon}
        </div>
      </div>

      <div className="flex items-end justify-between mt-4">
        <div>
          <div className="flex items-baseline gap-1">
            <motion.span 
              key={metric.value}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-black tracking-tight text-white font-mono"
            >
              {metric.value.toLocaleString()}
            </motion.span>
            {metric.unit && <span className="text-sm font-bold text-slate-400">{metric.unit}</span>}
          </div>

          <div className="flex items-center gap-1 mt-1">
            {metric.trend === 'up' && <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />}
            {metric.trend === 'down' && <ArrowDownRight className="w-3.5 h-3.5 text-rose-400" />}
            {metric.trend === 'stable' && <Minus className="w-3.5 h-3.5 text-slate-400" />}
            <span className={`text-xs font-mono font-bold ${
              metric.trend === 'up' ? 'text-emerald-400' : metric.trend === 'down' ? 'text-rose-400' : 'text-slate-400'
            }`}>
              {metric.changePercent !== 0 ? `${metric.changePercent > 0 ? '+' : ''}${metric.changePercent}%` : 'Stable'}
            </span>
          </div>
        </div>

        <div className="w-24 h-12 overflow-hidden opacity-70">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={metric.sparklineData}>
              <Line
                type="monotone"
                dataKey="value"
                stroke={glowColor === 'cyan' ? '#06b6d4' : glowColor === 'purple' ? '#a855f7' : glowColor === 'emerald' ? '#10b981' : '#f43f5e'}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};