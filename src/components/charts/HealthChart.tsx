'use client';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

export const HealthChart = () => {
  const data = [
    { name: 'Nominal', value: 78, color: '#10b981' },
    { name: 'Warning', value: 14, color: '#f59e0b' },
    { name: 'Critical', value: 8, color: '#ef4444' },
  ];

  return (
    <div className="w-full h-48 relative flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
          <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={75} paddingAngle={4} dataKey="value">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute text-center">
        <span className="text-2xl font-black font-mono text-white">92.4%</span>
        <p className="text-[10px] uppercase font-mono tracking-widest text-slate-500">Avg Fleet</p>
      </div>
    </div>
  );
};