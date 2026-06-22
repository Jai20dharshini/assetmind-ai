'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Box, Wrench, ShieldCheck, Network, Cpu, FilePieChart, Settings } from 'lucide-react';

export const Sidebar = () => {
  const pathname = usePathname();
  const navItems = [
    { label: 'Executive HUD', icon: LayoutDashboard, href: '/dashboard' },
    { label: 'Asset Ledger', icon: Box, href: '/assets' },
    { label: 'Predictive Maintenance', icon: Wrench, href: '/maintenance' },
    { label: 'Compliance Audit', icon: ShieldCheck, href: '/compliance' },
    { label: 'Knowledge Graph', icon: Network, href: '/knowledge-graph' },
    { label: 'AI Copilot Control', icon: Cpu, href: '/copilot' },
    { label: 'Deep Analytics', icon: FilePieChart, href: '/reports' },
    { label: 'System Settings', icon: Settings, href: '/settings' },
  ];

  return (
    <aside className="w-64 border-r border-slate-800/80 bg-slate-950/20 backdrop-blur-md flex flex-col justify-between p-4 z-40">
      <nav className="space-y-1">
        <p className="text-[9px] font-mono uppercase text-slate-600 tracking-widest px-3 mb-3">Operational Domains</p>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href} href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all font-mono text-xs group relative ${
                isActive ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.05)]' : 'text-slate-400 hover:text-white hover:bg-slate-900/40 border border-transparent'
              }`}
            >
              {isActive && <span className="absolute left-0 w-1 h-1/2 bg-cyan-400 rounded-r" />}
              <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400'}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-800/60 text-[10px] font-mono text-slate-500 space-y-1">
        <p>Deployment: SEC-HYD-09</p>
        <p>Core State: Active Sync</p>
      </div>
    </aside>
  );
};