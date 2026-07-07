import React from 'react';
import type { Severity } from '../../../types';
import { SEVERITY_BG, getSeverityLabel } from '../../../utils/formatters';

interface SeverityBadgeProps {
  severity: Severity;
  className?: string;
}

export const SeverityBadge: React.FC<SeverityBadgeProps> = ({ severity, className = '' }) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase ${SEVERITY_BG[severity]} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full inline-block ${severity === 'critical' ? 'bg-red-400 animate-pulse' : 'bg-current'}`} />
      {getSeverityLabel(severity)}
    </span>
  );
};
