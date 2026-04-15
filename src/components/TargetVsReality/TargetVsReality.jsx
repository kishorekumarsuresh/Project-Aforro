import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import './TargetVsReality.css';

const data = [
  { month: 'Jan', reality: 5000, target: 7000 },
  { month: 'Feb', reality: 6000, target: 8500 },
  { month: 'Mar', reality: 6500, target: 9000 },
  { month: 'Apr', reality: 7500, target: 10500 },
  { month: 'May', reality: 8823, target: 12122 },
  { month: 'June', reality: 5500, target: 7500 },
  { month: 'July', reality: 6000, target: 8000 },
];

const seriesConfig = [
  { key: 'reality', label: 'Reality Sales', sublabel: 'Global', color: '#22c55e', iconBg: '#22c55e', value: '8,823' },
  { key: 'target', label: 'Target Sales', sublabel: 'Commercial', color: '#f5c542', iconBg: '#fef3c7', value: '12,122' },
];

export default function TargetVsReality() {
  const [visible, setVisible] = useState({ reality: true, target: true });

  const toggle = (key) => setVisible((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="target-reality">
      <h2>Target vs Reality</h2>
      <ResponsiveContainer width="100%" height={170}>
        <BarChart data={data} barGap={2} barCategoryGap="20%">
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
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
            <Bar
              key={s.key}
              dataKey={s.key}
              name={s.label}
              fill={s.color}
              radius={[4, 4, 0, 0]}
              barSize={12}
              hide={!visible[s.key]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
      <div className="target-reality-legend">
        {seriesConfig.map((s) => (
          <div
            key={s.key}
            className={`tr-legend-item tr-legend-clickable ${!visible[s.key] ? 'tr-legend-inactive' : ''}`}
            onClick={() => toggle(s.key)}
          >
            <span className="tr-legend-icon" style={{ background: s.iconBg }}>📦</span>
            <div className="tr-legend-text">
              <span className="tr-legend-label">{s.label}</span>
              <span className="tr-legend-sublabel">{s.sublabel}</span>
            </div>
            <span className="tr-legend-value" style={{ color: '#22c55e' }}>{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
