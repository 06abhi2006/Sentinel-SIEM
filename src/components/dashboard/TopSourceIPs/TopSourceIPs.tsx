import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader } from '../../common/Card/Card';
import type { SourceIP } from '../../../types';
import { SEVERITY_COLORS, formatNumber } from '../../../utils/formatters';

interface TopSourceIPsProps {
  data: SourceIP[];
}

export const TopSourceIPsCard: React.FC<TopSourceIPsProps> = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
    >
      <Card className="h-full flex flex-col">
        <CardHeader title="Top Source IPs" subtitle="Most active attack sources" />

        <div className="space-y-3 flex-1">
          {data.map((entry, i) => {
            const pct = (entry.count / entry.maxCount) * 100;
            const color = SEVERITY_COLORS[entry.severity];

            return (
              <div key={entry.ip} className="group">
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-600 font-mono w-4 text-right">
                      {i + 1}
                    </span>
                    <span className="text-[11px] font-mono font-bold" style={{ color }}>
                      {entry.ip}
                    </span>
                    <span className="text-[9px] text-gray-600 bg-[#090E17] px-1.5 py-0.5 rounded border border-[#374151]">
                      {entry.countryCode}
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-400 font-mono">
                    {formatNumber(entry.count)}
                  </span>
                </div>
                <div className="h-1.5 bg-[#090E17] rounded-full overflow-hidden ml-6">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}60` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 + i * 0.05 }}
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
