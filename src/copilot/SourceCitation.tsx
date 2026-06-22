import { FileText } from 'lucide-react';

export const SourceCitation = ({ text }: { text: string }) => {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-950 border border-slate-800 rounded text-[9px] font-mono text-slate-400">
      <FileText className="w-2.5 h-2.5 text-cyan-400" />
      {text}
    </span>
  );
};