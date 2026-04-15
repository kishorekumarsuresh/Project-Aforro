import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import './VolumeVsService.css';

const data = [
  { month: 'Jan', volume: 160, services: 80 },
  { month: 'Feb', volume: 180, services: 90 },
  { month: 'Mar', volume: 150, services: 100 },
  { month: 'Apr', volume: 170, services: 85 },
  { month: 'May', volume: 165, services: 95 },
  { month: 'Jun', volume: 120, services: 70 },
  { month: 'Jul', volume: 140, services: 60 },
];

const seriesConfig = [
  { key: 'volume', label: 'Volume', color: '#3b82f6', value: '1,135' },
  { key: 'services', label: 'Services', color: '#22c55e', value: '635' },
];

export default function VolumeVsService() {
  const [visible, setVisible] = useState({ volume: true, services: true });

  const toggle = (key) => setVisible((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="volume-service">
      <h2>Volume vs Service Level</h2>
      <ResponsiveContainer width="100%" height={170}>
        <BarChart data={data} barCategoryGap="30%">
          <XAxis hide />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              borderRadius: '12px',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              fontSize: '13px',
            }}
          />
          {visible.services && (
            <Bar
              dataKey="services"
              name="Services"
              stackId="stack"
              fill="#22c55e"
              radius={[0, 0, 0, 0]}
              barSize={28}
            />
          )}
          {visible.volume && (
            <Bar
              dataKey="volume"
              name="Volume"
              stackId="stack"
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
              barSize={28}
            />
          )}
        </BarChart>
      </ResponsiveContainer>
      <div className="volume-legend">
        {seriesConfig.map((s, i) => (
          <div key={s.key} className="volume-legend-group">
            {i > 0 && <div className="volume-legend-separator" />}
            <button
              className={`volume-legend-item volume-legend-btn ${!visible[s.key] ? 'volume-legend-inactive' : ''}`}
              onClick={() => toggle(s.key)}
            >
              <span className="volume-legend-dot" style={{ background: s.color }} />
              <span className="volume-legend-label">{s.label}</span>
            </button>
          </div>
        ))}
      </div>
      <div className="volume-values">
        {seriesConfig.map((s) => (
          <span
            key={s.key}
            className={`volume-val ${!visible[s.key] ? 'volume-val-inactive' : ''}`}
          >
            {s.value}
          </span>
        ))}
      </div>
    </div>
  );
}
