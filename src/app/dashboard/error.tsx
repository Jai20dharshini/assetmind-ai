'use client';
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="w-full p-6 border border-rose-500/20 rounded-xl bg-rose-500/5 backdrop-blur-xl space-y-4 font-mono">
      <h3 className="text-rose-400 font-bold text-sm uppercase tracking-wider">Critical Core Pipeline Disruption</h3>
      <p className="text-xs text-slate-300">{error.message || 'Unknown exception captured inside stream processing.'}</p>
      <button onClick={() => reset()} className="px-4 py-2 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 rounded-lg text-xs transition-colors">
        Re-align Pipeline Session
      </button>
    </div>
  );
}