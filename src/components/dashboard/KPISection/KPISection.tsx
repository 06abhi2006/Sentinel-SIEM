import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import type { KPICard } from '../../../types';
import { SEVERITY_COLORS } from '../../../utils/formatters';

// ─── Sparkline ────────────────────────────────────────────────────────────────

interface SparklineProps {
  data: number[];
  color: string;
}

const Sparkline: React.FC<SparklineProps> = ({ data, color }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 80;
  const height = 32;

  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg width={width} height={height} className="opacity-60">
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={areaPoints} fill={`url(#grad-${color})`} />
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" />
    </svg>
  );
};

// ─── KPI Card ─────────────────────────────────────────────────────────────────

const COLOR_MAP: Record<string, string> = {
  primary: '#3B82F6',
  accent: '#00E5FF',
  success: '#10B981',
  warning: '#F59E0B',
  critical: '#EF4444',
};

interface KPICardItemProps {
  card: KPICard;
  index: number;
}

const KPICardItem: React.FC<KPICardItemProps> = ({ card, index }) => {
  const color = COLOR_MAP[card.color];
  const IconComponent = (LucideIcons as Record<string, React.ElementType>)[card.icon];
  const isPositive = card.change >= 0;
  const ArrowIcon = isPositive ? LucideIcons.TrendingUp : LucideIcons.TrendingDown;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group relative rounded-xl border border-[#374151] bg-[#131B2B] p-4 flex flex-col justify-between h-28 overflow-hidden cursor-pointer hover:border-opacity-60 transition-all duration-300"
      style={{ '--card-color': color } as React.CSSProperties}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"
        style={{ boxShadow: `inset 0 0 30px ${color}10` }}
      />

      {/* Top row */}
      <div className="flex justify-between items-start z-10">
        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest leading-tight max-w-[80%]">
          {card.label}
        </span>
        {IconComponent && (
          <div style={{ color }} className="shrink-0">
            <IconComponent size={16} />
          </div>
        )}
      </div>

      {/* Value + Change */}
      <div className="z-10">
        <div
          className="text-2xl font-bold font-mono leading-none mb-1"
          style={{ color: card.color === 'critical' ? color : 'white' }}
        >
          {card.value}
          {card.unit && (
            <span className="text-base text-gray-500 font-normal">{card.unit}</span>
          )}
        </div>
        {card.changeLabel ? (
          <p className="text-[9px] text-gray-500 uppercase tracking-wide">{card.changeLabel}</p>
        ) : (
          <div
            className="flex items-center gap-1 text-[10px] font-bold"
            style={{ color: isPositive ? '#10B981' : '#EF4444' }}
          >
            <ArrowIcon size={10} />
            {Math.abs(card.change).toFixed(1)}%
          </div>
        )}
      </div>

      {/* Sparkline */}
      {card.sparkline && (
        <div className="absolute bottom-0 left-0 right-0 h-10 pointer-events-none">
          <Sparkline data={card.sparkline} color={color} />
        </div>
      )}
    </motion.div>
  );
};

// ─── KPI Section ─────────────────────────────────────────────────────────────

interface KPISectionProps {
  cards: KPICard[];
}

export const KPISection: React.FC<KPISectionProps> = ({ cards }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card, i) => (
        <KPICardItem key={card.id} card={card} index={i} />
      ))}
    </div>
  );
};
