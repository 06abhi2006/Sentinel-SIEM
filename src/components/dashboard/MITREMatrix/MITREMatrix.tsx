import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader } from '../../common/Card/Card';
import type { MITRETactic, MITRECoverage } from '../../../types';
import { cn } from '../../../utils/formatters';

// ─── Cell Styling ─────────────────────────────────────────────────────────────

const COVERAGE_STYLES: Record<MITRECoverage, string> = {
  detected: 'border-red-500/60 bg-red-500/10 text-red-400 shadow-[0_0_8px_rgba(239,68,68,0.2)]',
  targeted: 'border-amber-500/50 bg-amber-500/10 text-amber-400',
  partial: 'border-blue-500/40 bg-blue-500/10 text-blue-400',
  none: 'border-[#374151]/50 bg-[#090E17]/50 text-gray-600',
};

// ─── Technique Cell ───────────────────────────────────────────────────────────

interface TechniqueCellProps {
  name: string;
  coverage: MITRECoverage;
  count?: number;
  onClick: () => void;
}

const TechniqueCell: React.FC<TechniqueCellProps> = ({ name, coverage, count, onClick }) => {
  return (
    <button
      onClick={onClick}
      title={`${name}${count ? ` (${count} detections)` : ''}`}
      className={cn(
        'w-full text-left rounded border px-2 py-1.5 text-[8px] font-medium',
        'transition-all duration-200 hover:brightness-125',
        COVERAGE_STYLES[coverage],
      )}
    >
      <span className="truncate block leading-tight">{name}</span>
      {count !== undefined && count > 0 && (
        <span className="text-[7px] opacity-60 font-mono">{count} hits</span>
      )}
    </button>
  );
};

// ─── MITRE Matrix ─────────────────────────────────────────────────────────────

interface MITREMatrixProps {
  data: MITRETactic[];
}

const LEGEND: Array<{ coverage: MITRECoverage; label: string }> = [
  { coverage: 'detected', label: 'Detected' },
  { coverage: 'targeted', label: 'Targeted' },
  { coverage: 'partial', label: 'Partial' },
  { coverage: 'none', label: 'No Coverage' },
];

export const MITREMatrix: React.FC<MITREMatrixProps> = ({ data }) => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <Card>
        <CardHeader
          title="MITRE ATT&CK Matrix"
          subtitle="Detection coverage across all tactics"
          action={
            <div className="flex items-center gap-3">
              {LEGEND.map(({ coverage, label }) => (
                <div key={coverage} className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      'w-2 h-2 rounded-sm border',
                      COVERAGE_STYLES[coverage].split(' ').slice(0, 2).join(' '),
                    )}
                  />
                  <span className="text-[9px] text-gray-500">{label}</span>
                </div>
              ))}
            </div>
          }
        />

        <div className="overflow-x-auto">
          <div
            className="grid gap-3 min-w-max"
            style={{ gridTemplateColumns: `repeat(${data.length}, minmax(130px, 1fr))` }}
          >
            {data.map((tactic) => (
              <div key={tactic.id} className="flex flex-col gap-2">
                {/* Tactic header */}
                <div className="rounded border border-[#374151] bg-[#090E17] px-2 py-1.5 text-center">
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider leading-tight">
                    {tactic.name}
                  </p>
                </div>

                {/* Techniques */}
                <div className="flex flex-col gap-1.5">
                  {tactic.techniques.map((tech) => (
                    <TechniqueCell
                      key={tech.id}
                      name={tech.name}
                      coverage={tech.coverage}
                      count={tech.count}
                      onClick={() => setSelected(tech.id === selected ? null : tech.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {selected && (
          <p className="text-[10px] text-gray-500 mt-3">
            Selected: <span className="text-[#3B82F6] font-mono">{selected}</span>
          </p>
        )}
      </Card>
    </motion.div>
  );
};
