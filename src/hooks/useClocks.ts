import { useState, useEffect } from 'react';

interface ClockState {
  utc: string;
  local: string;
}

function formatTime(date: Date, utc: boolean): string {
  if (utc) {
    return date.toUTCString().split(' ')[4] + ' UTC';
  }
  return date.toLocaleTimeString('en-GB', { hour12: false }) + ' LCL';
}

export function useClocks(): ClockState {
  const [clocks, setClocks] = useState<ClockState>({
    utc: formatTime(new Date(), true),
    local: formatTime(new Date(), false),
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setClocks({
        utc: formatTime(now, true),
        local: formatTime(now, false),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return clocks;
}
