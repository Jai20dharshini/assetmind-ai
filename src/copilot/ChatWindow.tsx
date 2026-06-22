'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Terminal, HelpCircle, ArrowUpRight } from 'lucide-react';
import { MessageBubble } from './MessageBubble';

export const ChatWindow = () => {
  const [messages, setMessages] = useState([
    { id: '1', role: 'assistant', text: 'Operational RAG Knowledge Engine online. Supply asset id query coordinates.', confidence: 0.99, citations: [] }
  ]);
  const [input, setInput] = useState('');

  const prompts = [
    "Why did PUMP-101 fail last year?",
    "Check safety clearance for COMP-205 stator work.",
    "Summarize Section 21 of the Factory Act."
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now().toString(), role: 'user', text, confidence: 0, citations: [] };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const botMsg = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: text.toLowerCase().includes('pump-101') 
          ? 'Historical graph logging maps an unexpected 12% stress divergence on internal impeller housings due to severe localized cavitation mechanics.'
          : 'Parsing knowledge logs implies missing auxiliary structural shields on the asset housing matrix. Remediation suggested within 48 hours.',
        confidence: 0.94,
        citations: ['DOC-881 (PUMP-101 Operational Spec)', 'LL-2024-Cavitation-Log']
      };
      setMessages(prev => [...prev, botMsg]);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-[600px] border border-slate-800 rounded-xl bg-slate-950/40 backdrop-blur-xl overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.05)]">
      <div className="p-4 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span>ASSETMIND_COPILOT_CORE_V1</span>
        </div>
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <MessageBubble key={msg.id} role={msg.role} text={msg.text} confidence={msg.confidence} citations={msg.citations} />
          ))}
        </AnimatePresence>
      </div>

      <div className="p-4 border-t border-slate-800 space-y-3 bg-slate-900/20">
        <div className="flex gap-2 overflow-x-auto pb-1 max-w-full">
          {prompts.map((p, i) => (
            <button key={i} onClick={() => handleSend(p)} className="px-3 py-1 bg-slate-900/60 border border-slate-800 rounded-lg text-[10px] text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all font-mono whitespace-nowrap flex items-center gap-1">
              {p} <ArrowUpRight className="w-2.5 h-2.5" />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text" value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
            placeholder="Query telemetry knowledge graph network..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs text-white placeholder-slate-600 font-mono focus:outline-none focus:border-cyan-500/50"
          />
          <button onClick={() => handleSend(input)} className="px-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg transition-colors flex items-center justify-center">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};