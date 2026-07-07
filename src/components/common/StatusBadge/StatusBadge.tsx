import React from 'react';
import { cn } from '../../../utils/formatters';

type StatusType = 'online' | 'offline' | 'warning' | 'neutral';

interface StatusBadgeProps {
  status: StatusType;
  label: string;
  pulse?: boolean;
  className?: string;
}

const STATUS_STYLES: Record<StatusType, { dot: string; container: string; text: string }> = {
  online: {
    dot: 'bg-[#10B981] shadow-[0_0_8px_#10B981]',
    container: 'bg-[#10B981]/10 border border-[#10B981]/20',
    text: 'text-[#10B981]',
  },
  offline: {
    dot: 'bg-red-500 shadow-[0_0_8px_#EF4444]',
    container: 'bg-red-500/10 border border-red-500/20',
    text: 'text-red-400',
  },
  warning: {
    dot: 'bg-amber-500',
    container: 'bg-amber-500/10 border border-amber-500/20',
    text: 'text-amber-400',
  },
  neutral: {
    dot: 'bg-gray-500',
    container: 'bg-gray-500/10 border border-gray-500/20',
    text: 'text-gray-400',
  },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  label,
  pulse = true,
  className,
}) => {
  const styles = STATUS_STYLES[status];
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 px-3 py-1.5 rounded-full',
        styles.container,
        className,
      )}
    >
      <div className={cn('w-1.5 h-1.5 rounded-full shrink-0', styles.dot, pulse && 'animate-pulse')} />
      <span className={cn('text-[10px] font-bold tracking-wider uppercase font-mono', styles.text)}>
        {label}
      </span>
    </div>
  );
};
