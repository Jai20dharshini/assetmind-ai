import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useAlerts } from './useAlerts';
import { AlertItem } from './AlertItem';
import { Radio } from 'lucide-react';

export const AlertCenter: React.FC = () => {
  const { alerts, markAsRead, dismissAlert } = useAlerts();

  return (
    <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-800 rounded-xl p-5 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 border-b border-slate-800/60 pb-3">
        <div className="flex items-center gap-2">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
          </div>
          <h3 className="text-sm font-bold tracking-wider text-slate-300 uppercase flex items-center gap-2">
            <Radio className="w-4 h-4 text-rose-400" /> Real-time Telemetry Stream
          </h3>
        </div>
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
          {alerts.filter(a => !a.read).length} Unread
        </span>
      </div>

      <div className="space-y-2 overflow-y-auto pr-1 flex-1 max-h-[440px] custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {alerts.map((alert) => (
            <AlertItem
              key={alert.id}
              alert={alert}
              onMarkRead={markAsRead}
              onDismiss={dismissAlert}
            />
          ))}
        </AnimatePresence>
        {alerts.length === 0 && (
          <div className="text-center py-8 text-xs font-mono text-slate-500 border border-dashed border-slate-800 rounded-lg">
            No active telemetry flags. System nominal.
          </div>
        )}
      </div>
    </div>
  );
};