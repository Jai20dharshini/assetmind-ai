import { ChatWindow } from '@/components/copilot/ChatWindow';
import { Cpu, Terminal, ShieldAlert } from 'lucide-react';

export default function CopilotPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold font-mono tracking-tight text-white uppercase">Generative Multi-Agent Workspace</h2>
        <p className="text-xs font-mono text-slate-500">Query dense historical incident memory stores and plant standard operation regulations via unified RAG pipelines</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        <div className="lg:col-span-3">
          <ChatWindow />
        </div>
        <div className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl space-y-4">
          <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-purple-400" /> Operational Context
          </h3>
          <p className="text-xs text-slate-400 font-sans leading-relaxed">
            The agent coordinates responses by reading raw vector blocks from ChromaDB and matching physical nodes inside Neo4j.
          </p>
          <div className="space-y-2 pt-3 border-t border-slate-900 font-mono text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-500">Vector Collection</span>
              <span className="text-slate-300">plant_manuals_v4</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Embedding Node</span>
              <span className="text-slate-300">NVidia-Tensor-Local</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Temperature</span>
              <span className="text-slate-300">0.1 (Strict Truth)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}