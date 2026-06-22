'use client';
import { useEffect } from 'react';
import { useDashboardStore } from '@/store/dashboardStore';
import { KPICard } from '@/components/cards/KPICard';
import { AlertCard } from '@/components/cards/AlertCard';
import { RecommendationCard } from '@/components/cards/RecommendationCard';
import { HealthChart } from '@/components/charts/HealthChart';
import { ComplianceChart } from '@/components/charts/ComplianceChart';
import { DowntimeChart } from '@/components/charts/DowntimeChart';
import { Box, ShieldAlert, CheckSquare, FileText, Activity, Layers } from 'lucide-react';

export default function DashboardPage() {
  const { alerts, recommendations, updateGlobalMetrics } = useDashboardStore();

  useEffect(() => {
    const ticker = setInterval(() => updateGlobalMetrics(), 5000);
    return () => clearInterval(ticker);
  }, [updateGlobalMetrics]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <KPICard title="Total Asset Matrix" value={1482} icon={Box} trend="+3 configured this month" trendType="positive" />
        <KPICard title="Critical HUD Alerts" value={alerts.filter(a=>a.severity==='critical').length} icon={ShieldAlert} trend="Requires active intervention" trendType="negative" />
        <KPICard title="Compliance Index" value="94.2%" icon={CheckSquare} trend="+0.4% from past baseline" trendType="positive" />
        <KPICard title="Docs Ingestion Bank" value="48,104" icon={FileText} trend="Continuous sync operational" trendType="neutral" />
        <KPICard title="Graph Vector Coverage" value="92.1%" icon={Layers} trend="12.4k node mappings active" trendType="positive" />
        <KPICard title="Active Work Orders" value={34} icon={Activity} trend="6 units flagged urgent" trendType="negative" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl">
          <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-4">Operational Fleet Health</h3>
          <HealthChart />
        </div>
        <div className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl">
          <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-4">Framework Compliance Split</h3>
          <ComplianceChart />
        </div>
        <div className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl">
          <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-4">Down-cycle Analysis</h3>
          <DowntimeChart />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl space-y-4">
          <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider">Prescriptive AI Actions</h3>
          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
            {recommendations.map(r => <RecommendationCard key={r.id} rec={r} />)}
          </div>
        </div>
        <div className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl space-y-4">
          <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider">Live Telemetry Alert Stream</h3>
          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
            {alerts.map(a => <AlertCard key={a.id} alert={a} />)}
          </div>
        </div>
      </div>
    </div>
  );
}