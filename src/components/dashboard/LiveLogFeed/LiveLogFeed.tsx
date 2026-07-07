import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { Card, CardHeader } from '../../common/Card/Card';
import { StatusBadge } from '../../common/StatusBadge/StatusBadge';
import { useLiveFeed } from '../../../hooks/useLiveFeed';
import type { LogEntry, Severity } from '../../../types';
import { SEVERITY_COLORS, formatTimestamp } from '../../../utils/formatters';

// ─── Log Entry Row ────────────────────────────────────────────────────────────

interface LogEntryRowProps {
  entry: LogEntry;
}

const SEV_LABELS: Record<Severity, string> = {
  critical: 'CRIT',
  high: 'HIGH',
  medium: 'MED',
  low: 'LOW',
  info: 'INFO',
};

const LogEntryRow: React.FC<LogEntryRowProps> = ({ entry }) => {
  const color = SEVERITY_COLORS[entry.severity];

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="flex gap-2 border-b border-white/5 pb-1.5 text-[10px] font-mono hover:bg-white/5 px-1 rounded cursor-pointer"
    >
      <span className="text-[#3B82F6] shrink-0 leading-relaxed">
        {formatTimestamp(entry.timestamp)}
      </span>
      <span
        className="font-bold shrink-0 leading-relaxed w-8"
        style={{ color }}
      >
        [{SEV_LABELS[entry.severity]}]
      </span>
      <span
        className="truncate leading-relaxed"
        style={{ color: entry.severity === 'critical' ? color : entry.severity === 'high' ? '#F59E0B' : '#9CA3AF' }}
      >
        {entry.message}
      </span>
    </motion.div>
  );
};

// ─── Live Log Feed ────────────────────────────────────────────────────────────

export const LiveLogFeed: React.FC = () => {
  const { entries, isPaused, setIsPaused } = useLiveFeed({ maxEntries: 30, intervalMs: 2000 });
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (feedRef.current && !isPaused) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [entries, isPaused]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45 }}
      className="h-full flex flex-col"
    >
      <Card className="flex flex-col h-full">
        <CardHeader
          title="Live Log Stream"
          subtitle={`${(4821).toLocaleString()} EPS`}
          action={
            <div className="flex items-center gap-2">
              {!isPaused && <StatusBadge status="online" label="Live" />}
              <button
                onClick={() => setIsPaused((p) => !p)}
                className="p-1.5 rounded text-gray-500 hover:text-white hover:bg-white/5 transition-colors"
                title={isPaused ? 'Resume' : 'Pause'}
              >
                {isPaused ? <Play size={12} /> : <Pause size={12} />}
              </button>
            </div>
          }
        />

        <div
          ref={feedRef}
          className="flex-1 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar min-h-0"
        >
          <AnimatePresence initial={false}>
            {entries.map((entry) => (
              <LogEntryRow key={entry.id} entry={entry} />
            ))}
          </AnimatePresence>
        </div>
      </Card>
    </motion.div>
  );
};
