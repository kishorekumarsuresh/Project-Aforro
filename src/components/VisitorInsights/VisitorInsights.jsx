import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { month: 'Jan', loyal: 120, new: 80, unique: 50 },
  { month: 'Feb', loyal: 200, new: 150, unique: 100 },
  { month: 'Mar', loyal: 150, new: 200, unique: 80 },
  { month: 'Apr', loyal: 280, new: 120, unique: 150 },
  { month: 'May', loyal: 200, new: 250, unique: 120 },
  { month: 'Jun', loyal: 320, new: 180, unique: 200 },
  { month: 'Jul', loyal: 250, new: 300, unique: 150 },
  { month: 'Aug', loyal: 350, new: 200, unique: 250 },
  { month: 'Sep', loyal: 280, new: 350, unique: 180 },
  { month: 'Oct', loyal: 400, new: 280, unique: 320 },
  { month: 'Nov', loyal: 320, new: 250, unique: 200 },
  { month: 'Dec', loyal: 380, new: 320, unique: 280 },
];

const series = [
  { key: 'loyal', label: 'Loyal Customers', color: '#7c5cfc' },
  { key: 'new', label: 'New Customers', color: '#22c55e' },
  { key: 'unique', label: 'Unique Customers', color: '#f59e0b' },
];

export default function VisitorInsights() {
  const [visible, setVisible] = useState({ loyal: true, new: true, unique: true });

  const toggle = (key) => setVisible((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Visitor Insights</h2>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              borderRadius: '12px',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              fontSize: '13px',
            }}
          />
          {series.map((s) => (
            <Line
              key={s.key}
              type="monotone"
              dataKey={s.key}
              stroke={s.color}
              strokeWidth={2.5}
              dot={false}
              name={s.label}
              hide={!visible[s.key]}
            />
          ))}
        </LineChart>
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
