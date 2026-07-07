import { useState, useEffect, useCallback } from 'react';
import type { LogEntry } from '../types';
import { logsData, generateRandomLogEntry } from '../mock/logs';

interface UseLiveFeedOptions {
  maxEntries?: number;
  intervalMs?: number;
  paused?: boolean;
}

export function useLiveFeed({
  maxEntries = 50,
  intervalMs = 2500,
  paused = false,
}: UseLiveFeedOptions = {}) {
  const [entries, setEntries] = useState<LogEntry[]>(logsData.slice(0, 6));
  const [isPaused, setIsPaused] = useState(paused);

  const addEntry = useCallback((entry: LogEntry) => {
    setEntries((prev) => {
      const next = [entry, ...prev];
      return next.length > maxEntries ? next.slice(0, maxEntries) : next;
    });
  }, [maxEntries]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      addEntry(generateRandomLogEntry());
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isPaused, intervalMs, addEntry]);

  return { entries, isPaused, setIsPaused };
}
