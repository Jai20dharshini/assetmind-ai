'use client';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const FailureTrendChart = () => {
  const data = [
    { w: 'W1', real: 2, pred: 3 },
    { w: 'W2', real: 4, pred: 4 },
    { w: 'W3', real: 1, pred: 5 },
    { w: 'W4', real: 7, pred: 6 },
    { w: 'W5', real: 3, pred: 2 },
    { w: 'W6', real: 2, pred: 1 },
  ];

  return (
    <div className="w-full h-52">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis dataKey="w" stroke="#64748b" tick={{ fontSize: 10, fontFamily: 'monospace' }} />
          <YAxis stroke="#64748b" tick={{ fontSize: 10, fontFamily: 'monospace' }} />
          <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
          <Area type="monotone" dataKey="real" stroke="#ef4444" fill="rgba(239, 68, 68, 0.1)" strokeWidth={2} />
          <Area type="monotone" dataKey="pred" stroke="#a855f7" fill="rgba(168, 85, 247, 0.1)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};