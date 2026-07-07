import React from 'react';
import { cn } from '../../../utils/formatters';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: boolean;
  hover?: boolean;
  glow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = true,
  hover = false,
  glow = false,
}) => {
  return (
    <div
      className={cn(
        'rounded-xl border border-[#374151] bg-[#131B2B]',
        'transition-all duration-300',
        padding && 'p-5',
        hover && 'hover:border-[#3B82F6]/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)]',
        glow && 'shadow-[0_0_15px_rgba(59,130,246,0.15)]',
        className,
      )}
    >
      {children}
    </div>
  );
};

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const CardHeader: React.FC<CardHeaderProps> = ({ title, subtitle, action }) => {
  return (
    <div className="flex items-start justify-between mb-4">
      <div>
        <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
          {title}
        </h3>
        {subtitle && <p className="text-[11px] text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  );
};
