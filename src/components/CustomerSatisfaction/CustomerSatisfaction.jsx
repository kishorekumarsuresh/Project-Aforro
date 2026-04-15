import { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import './CustomerSatisfaction.css';

const data = [
  { month: 'Jan', lastMonth: 320, thisMonth: 400 },
  { month: 'Feb', lastMonth: 280, thisMonth: 350 },
  { month: 'Mar', lastMonth: 250, thisMonth: 310 },
  { month: 'Apr', lastMonth: 200, thisMonth: 280 },
  { month: 'May', lastMonth: 280, thisMonth: 350 },
  { month: 'Jun', lastMonth: 310, thisMonth: 300 },
  { month: 'Jul', lastMonth: 250, thisMonth: 380 },
  { month: 'Aug', lastMonth: 220, thisMonth: 280 },
  { month: 'Sep', lastMonth: 200, thisMonth: 250 },
  { month: 'Oct', lastMonth: 230, thisMonth: 310 },
  { month: 'Nov', lastMonth: 180, thisMonth: 420 },
];

const seriesConfig = [
  { key: 'lastMonth', label: 'Last Month', color: '#3b82f6', value: '$3,004', gradientId: 'colorLastMonth' },
  { key: 'thisMonth', label: 'This Month', color: '#22c55e', value: '$4,504', gradientId: 'colorThisMonth' },
];

export default function CustomerSatisfaction() {
  const [visible, setVisible] = useState({ lastMonth: true, thisMonth: true });

  const toggle = (key) => setVisible((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="satisfaction-chart">
      <h2>Customer Satisfaction</h2>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorLastMonth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorThisMonth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="month" hide />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              borderRadius: '12px',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              fontSize: '13px',
            }}
          />
          {seriesConfig.map((s) => (
            <Area
              key={s.key}
              type="monotone"
              dataKey={s.key}
              stroke={s.color}
              strokeWidth={2.5}
              fill={`url(#${s.gradientId})`}
              dot={{ r: 4, fill: s.color, strokeWidth: 0 }}
              name={s.label}
              hide={!visible[s.key]}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
      <div className="satisfaction-legend">
        {seriesConfig.map((s, i) => (
          <div key={s.key} className="satisfaction-legend-group">
            {i > 0 && <div className="legend-separator" />}
            <button
              className={`legend-item legend-btn ${!visible[s.key] ? 'legend-inactive' : ''}`}
              onClick={() => toggle(s.key)}
            >
              <span className="legend-line" style={{ background: s.color }} />
              <span>{s.label}</span>
              <span className="legend-value">{s.value}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
