import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader } from '../../common/Card/Card';
import type { SOCPerformanceData } from '../../../types';

// ─── Circular Gauge ───────────────────────────────────────────────────────────

interface CircularGaugeProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
}

const CircularGauge: React.FC<CircularGaugeProps> = ({
  value,
  size = 160,
  strokeWidth = 10,
  color = '#10B981',
}) => {
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="#1E293B"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
          style={{ filter: `drop-shadow(0 0 6px ${color}60)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-white font-mono">{value}</span>
        <span className="text-[10px] text-gray-500 uppercase tracking-wider">%</span>
        <span className="text-[9px] font-bold uppercase tracking-widest mt-0.5" style={{ color }}>
          Optimal
        </span>
      </div>
    </div>
  );
};

// ─── SOC Performance ─────────────────────────────────────────────────────────

interface SOCPerformanceCardProps {
  data: SOCPerformanceData;
}

export const SOCPerformanceCard: React.FC<SOCPerformanceCardProps> = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <Card className="h-full flex flex-col">
        <CardHeader title="SOC Performance" subtitle="Health metrics and coverage" />

        <div className="flex justify-center my-2">
          <CircularGauge value={data.healthScore} />
        </div>

        <div className="space-y-3 mt-2">
          {data.metrics.map((metric) => {
            const pct = Math.min((metric.value / metric.max) * 100, 100);
            return (
              <div key={metric.label}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                    {metric.label}
                  </span>
                  <span className="text-[10px] text-white font-mono font-bold">
                    {metric.value}{metric.unit}
                  </span>
                </div>
                <div className="h-1.5 bg-[#090E17] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: metric.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </motion.div>
  );
};
