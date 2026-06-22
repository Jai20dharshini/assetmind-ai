'use client';
import { Alert } from '@/services/mockAlerts';
import { ShieldAlert, AlertTriangle, Info, X } from 'lucide-react';
import { useDashboardStore } from '@/store/dashboardStore';

export const AlertCard = ({ alert }: { alert: Alert }) => {
  const dismissAlert = useDashboardStore((state) => state.dismissAlert);
  const severityConfig = {
    critical: { bg: 'bg-rose-500/10 border-rose-500/30', text: 'text-rose-400', icon: ShieldAlert },
    warning: { bg: 'bg-amber-500/10 border-amber-500/30', text: 'text-amber-400', icon: AlertTriangle },
    info: { bg: 'bg-cyan-500/10 border-cyan-500/30', text: 'text-cyan-400', icon: Info },
  };
  const config = severityConfig[alert.severity];
  const Icon = config.icon;

  return (
    <div className={`p-4 border rounded-xl flex items-start justify-between backdrop-blur-md transition-all ${config.bg}`}>
      <div className="flex gap-3">
        <div className={`p-2 bg-slate-950/60 rounded-lg border border-slate-800 ${config.text}`}>
          <Icon className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-black text-white">{alert.assetId}</span>
            <span className="text-[10px] font-mono text-slate-500">{alert.timestamp}</span>
          </div>
          <p className="text-xs text-slate-300 mt-1 font-sans leading-relaxed">{alert.message}</p>
        </div>
      </div>
      <button onClick={() => dismissAlert(alert.id)} className="text-slate-500 hover:text-white transition-colors p-0.5 rounded">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};