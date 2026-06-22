'use client';
import { motion } from 'framer-motion';
import { Cpu, User, BrainCircuit } from 'lucide-react';
import { SourceCitation } from './SourceCitation';

interface MessageProps {
  role: string;
  text: string;
  confidence?: number;
  citations?: string[];
}

export const MessageBubble = ({ role, text, confidence, citations }: MessageProps) => {
  const isBot = role === 'assistant';
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-3 ${isBot ? 'justify-start' : 'justify-end'}`}>
      {isBot && (
        <div className="p-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg h-8 w-8 flex items-center justify-center shrink-0">
          <Cpu className="w-4 h-4" />
        </div>
      )}
      <div className={`p-3.5 rounded-xl text-xs max-w-[80%] font-sans leading-relaxed border ${
        isBot ? 'bg-slate-900/60 border-slate-800 text-slate-200' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-200'
      }`}>
        <p>{text}</p>
        {isBot && confidence && (
          <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center gap-1.5 text-[10px] font-mono text-purple-400">
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>Confidence Index: {(confidence * 100).toFixed(0)}% Match</span>
          </div>
        )}
        {isBot && citations && citations.length > 0 && (
          <div className="mt-2 space-y-1">
            <p className="text-[9px] uppercase font-mono tracking-wider text-slate-500 font-bold">Verified Citations:</p>
            <div className="flex flex-wrap gap-1">
              {citations.map((c, idx) => <SourceCitation key={idx} text={c} />)}
            </div>
          </div>
        )}
      </div>
      {!isBot && (
        <div className="p-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-lg h-8 w-8 flex items-center justify-center shrink-0">
          <User className="w-4 h-4" />
        </div>
      )}
    </motion.div>
  );
};