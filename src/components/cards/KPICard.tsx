'use client';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend: string;
  trendType: 'positive' | 'negative' | 'neutral';
}

export const KPICard = ({ title, value, icon: Icon, trend, trendType }: KPICardProps) => {
  const trendColor = trendType === 'positive' ? 'text-emerald-400' : trendType === 'negative' ? 'text-rose-500' : 'text-slate-400';
  return (
    <motion.div whileHover={{ scale: 1.02, y: -2 }} transition={{ duration: 0.2 }}>
      <Card className="p-5 bg-slate-900/40 backdrop-blur-xl border border-slate-800 flex items-center justify-between relative overflow-hidden shadow-[inset_0_0_12px_rgba(30,41,59,0.5)]">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-transparent" />
        <div className="space-y-2">
          <p className="text-xs font-mono tracking-wider text-slate-400 uppercase">{title}</p>
          <h3 className="text-3xl font-black font-mono tracking-tight text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">{value}</h3>
          <p className={`text-xs font-mono ${trendColor}`}>{trend}</p>
        </div>
        <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
          <Icon className="w-6 h-6" />
        </div>
      </Card>
    </motion.div>
  );
};