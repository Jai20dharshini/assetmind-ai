import React from 'react';
import { motion } from 'framer-motion';
import { AlertLog } from './useAlerts';
import { Check, X, ShieldAlert, AlertCircle, Info } from 'lucide-react';

interface AlertItemProps {
  alert: AlertLog;
  onMarkRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

export const AlertItem: React.FC<AlertItemProps> = ({ alert, onMarkRead, onDismiss }) => {
  const severityMap = {
    critical: {
      border: 'border-rose-500/20 bg-rose-500/5',
      icon: <ShieldAlert className="w-4 h-4 text-rose-400" />,
      text: 'text-rose-400'
    },
    warning: {
      border: 'border-amber-500/20 bg-amber-500/5',
      icon: <AlertCircle className="w-4 h-4 text-amber-400" />,
      text: 'text-amber-400'
    },
    info: {
      border: 'border-blue-500/20 bg-blue-500/5',
      icon: <Info className="w-4 h-4 text-blue-400" />,
      text: 'text-blue-400'
    }
  };

  const currentStyle = severityMap[alert.severity];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`p-3 rounded-lg border flex items-center justify-between gap-4 transition-all ${
        alert.read ? 'opacity-50 grayscale-[30%] bg-slate-950/20 border-slate-900' : currentStyle.border
      }`}
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <div className="mt-0.5 shrink-0">{currentStyle.icon}</div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-200 leading-normal break-words">
            {alert.message}
          </p>
          <div className="flex gap-2 items-center mt-1 text-[10px] font-mono text-slate-500">
            <span className={`font-semibold uppercase tracking-wider ${currentStyle.text}`}>{alert.source}</span>
            <span>•</span>
            <span>{alert.timestamp}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-1 shrink-0">
        {!alert.read && (
          <button
            onClick={() => onMarkRead(alert.id)}
            className="p-1 rounded bg-slate-950 border border-slate-800 text-slate-400 hover:text-emerald-400 transition-colors"
            title="Mark Read"
          >
            <Check className="w-3 h-3" />
          </button>
        )}
        <button
          onClick={() => onDismiss(alert.id)}
          className="p-1 rounded bg-slate-950 border border-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
          title="Dismiss Alert"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </motion.div>
  );
};
