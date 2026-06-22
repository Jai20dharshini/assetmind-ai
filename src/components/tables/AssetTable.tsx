'use client';
import { useDashboardStore } from '@/store/dashboardStore';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export const AssetTable = () => {
  const { assets, setSelectedAssetId } = useDashboardStore();

  return (
    <div className="border border-slate-800 rounded-xl bg-slate-950/40 backdrop-blur-md overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-900/60 font-mono">
          <TableRow className="border-b border-slate-800 hover:bg-transparent">
            <TableHead className="text-slate-400">Asset ID</TableHead>
            <TableHead className="text-slate-400">Name</TableHead>
            <TableHead className="text-slate-400">Type</TableHead>
            <TableHead className="text-slate-400 text-right">Health Score</TableHead>
            <TableHead className="text-slate-400 text-center">Status</TableHead>
            <TableHead className="text-slate-400">Location</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {assets.map((asset) => (
            <TableRow
              key={asset.id}
              onClick={() => setSelectedAssetId(asset.id)}
              className="border-b border-slate-800/60 cursor-pointer hover:bg-slate-900/40 transition-colors group"
            >
              <TableCell className="font-mono font-black text-cyan-400 group-hover:underline">{asset.id}</TableCell>
              <TableCell className="text-slate-200 font-medium">{asset.name}</TableCell>
              <TableCell className="text-slate-400 font-mono text-xs">{asset.type}</TableCell>
              <TableCell className="text-right font-mono font-bold text-white">{asset.healthScore}%</TableCell>
              <TableCell className="text-center">
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${
                  asset.status === 'nominal' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                  asset.status === 'warning' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                  'bg-rose-500/10 text-rose-400 border-rose-500/20'
                }`}>
                  {asset.status}
                </span>
              </TableCell>
              <TableCell className="text-slate-400 text-xs font-sans">{asset.location}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};