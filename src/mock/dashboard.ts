import type { TimelineDataPoint, SOCPerformanceData, SourceIP } from '../types';

// ─── Attack Timeline ──────────────────────────────────────────────────────────

export const timelineData: TimelineDataPoint[] = [
  { time: '00:00', critical: 2, high: 5, medium: 12, low: 30 },
  { time: '02:00', critical: 1, high: 3, medium: 8, low: 22 },
  { time: '04:00', critical: 0, high: 2, medium: 6, low: 15 },
  { time: '06:00', critical: 1, high: 4, medium: 10, low: 28 },
  { time: '08:00', critical: 3, high: 8, medium: 20, low: 55 },
  { time: '10:00', critical: 5, high: 14, medium: 35, low: 80 },
  { time: '12:00', critical: 4, high: 12, medium: 30, low: 70 },
  { time: '14:00', critical: 12, high: 18, medium: 42, low: 95 },
  { time: '16:00', critical: 7, high: 15, medium: 38, low: 85 },
  { time: '18:00', critical: 3, high: 9, medium: 22, low: 60 },
  { time: '20:00', critical: 2, high: 6, medium: 15, low: 40 },
  { time: '22:00', critical: 1, high: 4, medium: 10, low: 25 },
];

// ─── SOC Performance ─────────────────────────────────────────────────────────

export const socPerformanceData: SOCPerformanceData = {
  healthScore: 88,
  metrics: [
    { label: 'Agent Coverage', value: 94, unit: '%', max: 100, color: '#3B82F6' },
    { label: 'Detection Rate', value: 97, unit: '%', max: 100, color: '#10B981' },
    { label: 'MTTD', value: 2.4, unit: 'h', max: 8, color: '#F59E0B' },
    { label: 'MTTR', value: 4.1, unit: 'h', max: 24, color: '#00E5FF' },
  ],
};

// ─── Top Source IPs ───────────────────────────────────────────────────────────

export const topSourceIPsData: SourceIP[] = [
  { ip: '185.122.4.15', country: 'Russia', countryCode: 'RU', count: 12400, maxCount: 12400, severity: 'critical' },
  { ip: '92.10.11.4', country: 'France', countryCode: 'FR', count: 8100, maxCount: 12400, severity: 'high' },
  { ip: '104.21.5.12', country: 'Netherlands', countryCode: 'NL', count: 5200, maxCount: 12400, severity: 'medium' },
  { ip: '45.33.22.88', country: 'China', countryCode: 'CN', count: 3900, maxCount: 12400, severity: 'high' },
  { ip: '195.54.160.230', country: 'Ukraine', countryCode: 'UA', count: 2700, maxCount: 12400, severity: 'medium' },
  { ip: '77.88.55.80', country: 'Germany', countryCode: 'DE', count: 1800, maxCount: 12400, severity: 'low' },
];
