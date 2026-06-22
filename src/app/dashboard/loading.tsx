export default function Loading() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center space-y-4 font-mono text-xs text-cyan-400">
      <div className="w-12 h-12 border-2 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin" />
      <span className="tracking-widest uppercase">Initializing Tactical HUD Viewport...</span>
    </div>
  );
}