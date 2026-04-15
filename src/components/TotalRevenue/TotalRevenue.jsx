import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { day: 'Monday', online: 15000, offline: 8000 },
  { day: 'Tuesday', online: 12000, offline: 10000 },
  { day: 'Wednesday', online: 8000, offline: 6000 },
  { day: 'Thursday', online: 18000, offline: 11000 },
  { day: 'Friday', online: 10000, offline: 14000 },
  { day: 'Saturday', online: 20000, offline: 9000 },
  { day: 'Sunday', online: 14000, offline: 12000 },
];

const series = [
  { key: 'online', label: 'Online Sales', color: '#7c5cfc' },
  { key: 'offline', label: 'Offline Sales', color: '#22c55e' },
];

export default function TotalRevenue() {
  const [visible, setVisible] = useState({ online: true, offline: true });

  const toggle = (key) => setVisible((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Total Revenue</h2>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(val) => val.slice(0, 3)}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(val) => `${val / 1000}k`}
          />
          <Tooltip
            contentStyle={{
              borderRadius: '12px',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              fontSize: '13px',
            }}
            formatter={(value) => [`$${(value / 1000).toFixed(1)}k`, undefined]}
          />
          {series.map((s) => (
            <Bar
              key={s.key}
              dataKey={s.key}
              name={s.label}
              fill={s.color}
              radius={[4, 4, 0, 0]}
              barSize={14}
              hide={!visible[s.key]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
      <div className="flex items-center justify-center gap-5 mt-3">
        {series.map((s) => (
          <button
            key={s.key}
            onClick={() => toggle(s.key)}
            className={`flex items-center gap-1.5 text-xs cursor-pointer border-none bg-transparent transition-opacity ${!visible[s.key] ? 'opacity-35' : 'opacity-100'}`}
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
            <span className="text-gray-500">{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
