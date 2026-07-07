import React from 'react';
import { RefreshCw, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { KPISection } from '../../components/dashboard/KPISection/KPISection';
import { AttackTimeline } from '../../components/dashboard/AttackTimeline/AttackTimeline';
import { SOCPerformanceCard } from '../../components/dashboard/SOCPerformance/SOCPerformance';
import { TopSourceIPsCard } from '../../components/dashboard/TopSourceIPs/TopSourceIPs';
import { MITREMatrix } from '../../components/dashboard/MITREMatrix/MITREMatrix';
import { AlertsTable } from '../../components/dashboard/AlertsTable/AlertsTable';
import { LiveLogFeed } from '../../components/dashboard/LiveLogFeed/LiveLogFeed';
import { StatusBadge } from '../../components/common/StatusBadge/StatusBadge';
import { Button } from '../../components/common/Button/Button';
import { kpisData } from '../../mock/kpis';
import { alertsData } from '../../mock/alerts';
import { timelineData, socPerformanceData, topSourceIPsData } from '../../mock/dashboard';
import { mitreData } from '../../mock/mitre';
import type { Alert } from '../../types';

// ─── Page Header ─────────────────────────────────────────────────────────────

const DashboardHeader: React.FC = () => {
  const [range, setRange] = React.useState('24h');
  const ranges = ['1H', '6H', '24H', '7D', '30D'];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
    >
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight">Security Dashboard</h1>
        <p className="text-xs text-gray-500 mt-0.5">Real-time threat monitoring &amp; operational overview</p>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <StatusBadge status="online" label="Live" />

        <div className="flex items-center bg-[#131B2B] border border-[#374151] rounded-lg overflow-hidden">
          {ranges.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r.toLowerCase())}
              className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                range === r.toLowerCase()
                  ? 'bg-[#3B82F6] text-white'
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <Button size="sm" variant="ghost" icon={<RefreshCw size={12} />}>
          Refresh
        </Button>
        <Button size="sm" variant="primary" icon={<Download size={12} />}>
          Export
        </Button>
      </div>
    </motion.div>
  );
};

// ─── Dashboard Page ───────────────────────────────────────────────────────────

export const DashboardPage: React.FC = () => {
  const handleAlertOpen = React.useCallback((alert: Alert) => {
    // Future: open side drawer
    console.log('Opening alert:', alert.id);
  }, []);

  return (
    <div className="space-y-6">
      <DashboardHeader />

      {/* KPI Row */}
      <KPISection cards={kpisData} />

      {/* Main Charts Row: Timeline (2/3) + SOC Performance (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AttackTimeline data={timelineData} />
        </div>
        <div>
          <SOCPerformanceCard data={socPerformanceData} />
        </div>
      </div>

      {/* Secondary Row: Top Source IPs (1/3) + MITRE Matrix (2/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <TopSourceIPsCard data={topSourceIPsData} />
        </div>
        <div className="lg:col-span-2">
          <MITREMatrix data={mitreData} />
        </div>
      </div>

      {/* Bottom Row: Alerts Table (2/3) + Live Feed (1/3) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <AlertsTable alerts={alertsData} onOpenAlert={handleAlertOpen} />
        </div>
        <div className="flex flex-col" style={{ minHeight: '400px' }}>
          <LiveLogFeed />
        </div>
      </div>
    </div>
  );
};
