import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { motion } from 'framer-motion';
import { Card, CardHeader } from '../../common/Card/Card';
import type { TimelineDataPoint } from '../../../types';

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1E293B] border border-[#374151] rounded-lg px-4 py-3 shadow-xl text-xs">
      <p className="text-gray-400 mb-2 font-mono">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-gray-300 capitalize">{entry.name}:</span>
          <span className="text-white font-bold ml-1">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

// ─── Attack Timeline ──────────────────────────────────────────────────────────

interface AttackTimelineProps {
  data: TimelineDataPoint[];
}

export const AttackTimeline: React.FC<AttackTimelineProps> = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Card>
        <CardHeader
          title="Attack Timeline (24H)"
          subtitle="Events and alerts distributed over time"
          action={
            <span className="text-[9px] bg-[#3B82F6] text-white px-2 py-0.5 rounded font-bold uppercase tracking-widest">
              Live
            </span>
          }
        />
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="gradCritical" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradHigh" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradMedium" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" strokeOpacity={0.5} />
            <XAxis
              dataKey="time"
              tick={{ fill: '#6B7280', fontSize: 10, fontFamily: 'monospace' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#6B7280', fontSize: 10, fontFamily: 'monospace' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '10px', color: '#9CA3AF', paddingTop: '12px' }}
              formatter={(value) => value.charAt(0).toUpperCase() + value.slice(1)}
            />
            <Area type="monotone" dataKey="critical" stroke="#EF4444" strokeWidth={2} fill="url(#gradCritical)" />
            <Area type="monotone" dataKey="high" stroke="#F59E0B" strokeWidth={1.5} fill="url(#gradHigh)" />
            <Area type="monotone" dataKey="medium" stroke="#3B82F6" strokeWidth={1.5} fill="url(#gradMedium)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </motion.div>
  );
};
