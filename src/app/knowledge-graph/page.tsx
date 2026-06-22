'use client';
import { useState } from 'react';
import { Network, Info, Layers, Maximize2 } from 'lucide-react';

export default function KnowledgeGraphPage() {
  const [selectedNode, setSelectedNode] = useState<{ id: string; type: string; info: string } | null>({
    id: 'PUMP-101',
    type: 'Equipment Node',
    info: 'Connected to 4 distinct operational history manuals. Structural parent of primary fluid circuit B.'
  });

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div>
        <h2 className="text-xl font-bold font-mono tracking-tight text-white uppercase">Topological Knowledge Mesh Network</h2>
        <p className="text-xs font-mono text-slate-500">Cross-entity entity extraction mapping drawn across manuals, incidents, and telemetry nodes</p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch min-h-[500px]">
        <div className="lg:col-span-3 border border-slate-800 rounded-xl bg-slate-950/60 relative overflow-hidden flex items-center justify-center group shadow-[inset_0_0_40px_rgba(0,0,0,0.8)]">
          <div className="absolute top-4 left-4 p-3 bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-800 text-xs font-mono text-slate-400 space-y-1.5 z-10 shadow-lg">
            <p className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-cyan-400" /> Equipment Entity</p>
            <p className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-rose-500" /> Failure Event Pattern</p>
            <p className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-500" /> Legal Compliance Mandate</p>
          </div>

          {/* Interactive React Flow Abstraction Vector Canvas rendering */}
          <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
          
          <svg className="w-full h-full max-h-[500px] p-8" viewBox="0 0 600 400">
            <g stroke="#334155" strokeWidth="2" strokeDasharray="4">
              <line x1="150" y1="200" x2="350" y2="120" />
              <line x1="350" y1="120" x2="480" y2="280" />
              <line x1="150" y1="200" x2="480" y2="280" />
            </g>
            <circle cx="150" cy="200" r="35" fill="#0f172a" stroke="#22d3ee" strokeWidth="3" className="cursor-pointer hover:fill-slate-900" onClick={() => setSelectedNode({ id: 'PUMP-101', type: 'Equipment Node', info: 'Linked directly with Cavitation-Event-2025.' })} />
            <text x="150" y="248" fill="#fff" fontSize="10" fontFamily="monospace" textAnchor="middle">PUMP-101</text>
            
            <circle cx="350" cy="120" r="30" fill="#0f172a" stroke="#f43f5e" strokeWidth="3" className="cursor-pointer hover:fill-slate-900" onClick={() => setSelectedNode({ id: 'CAVITATION-EVENT', type: 'Failure Event Node', info: 'Documented recurring frequency stress trigger point matching blade decay parameters.' })} />
            <text x="350" y="168" fill="#fff" fontSize="10" fontFamily="monospace" textAnchor="middle">CAVITATION-EVENT</text>

            <circle cx="480" cy="280" r="32" fill="#0f172a" stroke="#a855f7" strokeWidth="3" className="cursor-pointer hover:fill-slate-900" onClick={() => setSelectedNode({ id: 'ISO-55001', type: 'Regulation Node', info: 'Mandates strict continuous tracking of variable cavitation indicators.' })} />
            <text x="480" y="328" fill="#fff" fontSize="10" fontFamily="monospace" textAnchor="middle">ISO-55001</text>
          </svg>

          <span className="absolute bottom-4 right-4 text-[10px] font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
            Graph Engine Canvas Viewport
          </span>
        </div>

        <div className="border border-slate-800 rounded-xl p-5 bg-slate-900/20 backdrop-blur-xl flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
              <Info className="w-4 h-4 text-cyan-400" /> Entity Inspector
            </h3>
            {selectedNode ? (
              <div className="space-y-3 font-mono text-xs">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Target Identifier</span>
                  <strong className="text-white text-sm font-black">{selectedNode.id}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Topology Class</span>
                  <span className="text-cyan-400 font-bold">{selectedNode.type}</span>
                </div>
                <div className="pt-3 border-t border-slate-900">
                  <span className="text-[10px] text-slate-500 uppercase block mb-1">Knowledge Context Payload</span>
                  <p className="text-slate-300 font-sans leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-900">{selectedNode.info}</p>
                </div>
              </div>
            ) : (
              <p className="text-xs font-mono text-slate-500 italic">Select a node inside the relational space to parse structural telemetry</p>
            )}
          </div>
          <button className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-xs rounded-xl transition-colors uppercase tracking-wide mt-4">
            Isolate Traversal Path
          </button>
        </div>
      </div>
    </div>
  );
}