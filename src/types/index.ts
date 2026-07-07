// ─── Core Enums ──────────────────────────────────────────────────────────────

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';
export type AlertStatus = 'new' | 'investigating' | 'contained' | 'resolved' | 'suppressed';
export type AssetStatus = 'online' | 'offline' | 'at-risk';
export type AgentStatus = 'active' | 'inactive' | 'outdated';

// ─── KPI ─────────────────────────────────────────────────────────────────────

export interface KPICard {
  id: string;
  label: string;
  value: string | number;
  unit?: string;
  change: number; // percentage
  changeLabel?: string;
  icon: string; // lucide icon name
  color: 'primary' | 'accent' | 'success' | 'warning' | 'critical';
  sparkline?: number[];
}

// ─── Alert ───────────────────────────────────────────────────────────────────

export interface Alert {
  id: string;
  severity: Severity;
  name: string;
  rule: string;
  device: string;
  sourceIp: string;
  destinationIp?: string;
  username?: string;
  mitreTactic: string;
  mitreTechnique: string;
  status: AlertStatus;
  analyst?: string;
  createdAt: string;
}

// ─── Log Entry ───────────────────────────────────────────────────────────────

export interface LogEntry {
  id: string;
  timestamp: string;
  severity: Severity;
  hostname: string;
  username: string;
  sourceIp: string;
  eventType: string;
  mitreTechnique?: string;
  source: string;
  message: string;
  raw?: string;
}

// ─── MITRE ───────────────────────────────────────────────────────────────────

export type MITRECoverage = 'detected' | 'targeted' | 'partial' | 'none';

export interface MITRETechnique {
  id: string;
  name: string;
  coverage: MITRECoverage;
  count?: number;
}

export interface MITRETactic {
  id: string;
  name: string;
  techniques: MITRETechnique[];
}

// ─── Source IP ────────────────────────────────────────────────────────────────

export interface SourceIP {
  ip: string;
  country: string;
  countryCode: string;
  count: number;
  maxCount: number;
  severity: Severity;
}

// ─── Timeline ────────────────────────────────────────────────────────────────

export interface TimelineDataPoint {
  time: string;
  critical: number;
  high: number;
  medium: number;
  low: number;
}

// ─── SOC Performance ─────────────────────────────────────────────────────────

export interface SOCMetric {
  label: string;
  value: number;
  unit: string;
  max: number;
  color: string;
}

export interface SOCPerformanceData {
  healthScore: number;
  metrics: SOCMetric[];
}

// ─── Navigation ──────────────────────────────────────────────────────────────

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  badge?: number | string;
  badgeType?: 'critical' | 'warning' | 'info' | 'live' | 'ai';
  section?: string;
}
