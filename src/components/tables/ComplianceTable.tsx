import { mockCompliance } from '@/services/mockCompliance';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export const ComplianceTable = () => {
  return (
    <div className="border border-slate-800 rounded-xl bg-slate-950/40 backdrop-blur-md overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-900/60 font-mono">
          <TableRow className="border-b border-slate-800">
            <TableHead className="text-slate-400">Clause / Section</TableHead>
            <TableHead className="text-slate-400">Infracation Finding / Gap Description</TableHead>
            <TableHead className="text-slate-400 text-right">Potential Legal Penalty</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockCompliance.flatMap(f => f.gaps.map((gap, i) => (
            <TableRow key={i} className="border-b border-slate-800/60">
              <TableCell className="font-mono font-bold text-amber-400">{f.id} - {gap.clause}</TableCell>
              <TableCell className="text-slate-200 text-xs leading-relaxed">{gap.description}</TableCell>
              <TableCell className="text-right text-xs font-mono font-medium text-rose-400">{gap.penalty}</TableCell>
            </TableRow>
          )))}
        </TableBody>
      </Table>
    </div>
  );
};