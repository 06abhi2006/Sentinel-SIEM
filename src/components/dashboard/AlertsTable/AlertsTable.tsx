import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronUp, ChevronDown, MoreHorizontal, ExternalLink } from 'lucide-react';
import { Card, CardHeader } from '../../common/Card/Card';
import { SeverityBadge } from '../../common/SeverityBadge/SeverityBadge';
import { Button } from '../../common/Button/Button';
import type { Alert, AlertStatus } from '../../../types';
import { formatRelativeTime, cn } from '../../../utils/formatters';

// ─── Status Badge ─────────────────────────────────────────────────────────────

const STATUS_STYLES: Record<AlertStatus, string> = {
  new: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  investigating: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
  contained: 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
  resolved: 'bg-green-500/10 text-green-400 border border-green-500/20',
  suppressed: 'bg-gray-500/10 text-gray-400 border border-gray-500/20',
};

const AlertStatusBadge: React.FC<{ status: AlertStatus }> = ({ status }) => (
  <span className={cn('text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wide', STATUS_STYLES[status])}>
    {status}
  </span>
);

// ─── Table Header ─────────────────────────────────────────────────────────────

type SortKey = 'severity' | 'name' | 'createdAt';
type SortDir = 'asc' | 'desc';

interface TableHeaderProps {
  sortKey: SortKey;
  sortDir: SortDir;
  onSort: (key: SortKey) => void;
}

const SEVERITY_ORDER: Record<string, number> = {
  critical: 5, high: 4, medium: 3, low: 2, info: 1,
};

const AlertsTableHeader: React.FC<TableHeaderProps> = ({ sortKey, sortDir, onSort }) => {
  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ChevronUp size={12} className="opacity-20" />;
    return sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
  };

  const sortable = (col: SortKey, label: string) => (
    <th
      className="px-4 py-3 text-left text-[9px] font-bold text-gray-500 uppercase tracking-widest cursor-pointer hover:text-white transition-colors select-none"
      onClick={() => onSort(col)}
    >
      <div className="flex items-center gap-1">
        {label}
        <SortIcon col={col} />
      </div>
    </th>
  );

  return (
    <thead className="bg-[#090E17]/50">
      <tr>
        <th className="px-4 py-3 w-6">
          <input type="checkbox" className="accent-[#3B82F6] w-3.5 h-3.5" />
        </th>
        {sortable('severity', 'Severity')}
        {sortable('name', 'Alert Name')}
        <th className="px-4 py-3 text-left text-[9px] font-bold text-gray-500 uppercase tracking-widest">Rule</th>
        <th className="px-4 py-3 text-left text-[9px] font-bold text-gray-500 uppercase tracking-widest">Source IP</th>
        <th className="px-4 py-3 text-left text-[9px] font-bold text-gray-500 uppercase tracking-widest">Device</th>
        <th className="px-4 py-3 text-left text-[9px] font-bold text-gray-500 uppercase tracking-widest">MITRE</th>
        {sortable('createdAt', 'Time')}
        <th className="px-4 py-3 text-left text-[9px] font-bold text-gray-500 uppercase tracking-widest">Status</th>
        <th className="px-4 py-3 text-left text-[9px] font-bold text-gray-500 uppercase tracking-widest">Actions</th>
      </tr>
    </thead>
  );
};

// ─── Table Row ────────────────────────────────────────────────────────────────

interface AlertRowProps {
  alert: Alert;
  onOpen: (alert: Alert) => void;
}

const AlertRow: React.FC<AlertRowProps> = ({ alert, onOpen }) => (
  <tr
    className="border-t border-[#374151]/50 hover:bg-white/5 transition-colors cursor-pointer group"
    onClick={() => onOpen(alert)}
  >
    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
      <input type="checkbox" className="accent-[#3B82F6] w-3.5 h-3.5" />
    </td>
    <td className="px-4 py-3">
      <SeverityBadge severity={alert.severity} />
    </td>
    <td className="px-4 py-3">
      <span className="text-xs font-semibold text-white group-hover:text-[#3B82F6] transition-colors">
        {alert.name}
      </span>
    </td>
    <td className="px-4 py-3">
      <span className="text-[10px] text-gray-500 font-mono">{alert.rule}</span>
    </td>
    <td className="px-4 py-3">
      <span className="text-[10px] font-mono text-[#3B82F6]">{alert.sourceIp}</span>
    </td>
    <td className="px-4 py-3">
      <span className="text-[10px] text-gray-400">{alert.device}</span>
    </td>
    <td className="px-4 py-3">
      <div className="flex flex-col">
        <span className="text-[9px] text-gray-500">{alert.mitreTactic}</span>
        <span className="text-[9px] font-mono text-[#00E5FF]">{alert.mitreTechnique}</span>
      </div>
    </td>
    <td className="px-4 py-3">
      <span className="text-[10px] text-gray-500 font-mono">{formatRelativeTime(alert.createdAt)}</span>
    </td>
    <td className="px-4 py-3">
      <AlertStatusBadge status={alert.status} />
    </td>
    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          className="p-1 rounded text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
          onClick={() => onOpen(alert)}
        >
          <ExternalLink size={12} />
        </button>
        <button className="p-1 rounded text-gray-500 hover:text-white hover:bg-white/10 transition-colors">
          <MoreHorizontal size={12} />
        </button>
      </div>
    </td>
  </tr>
);

// ─── Pagination ───────────────────────────────────────────────────────────────

interface PaginationProps {
  page: number;
  total: number;
  perPage: number;
  onChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ page, total, perPage, onChange }) => {
  const totalPages = Math.ceil(total / perPage);
  return (
    <div className="flex items-center gap-1">
      <Button size="sm" onClick={() => onChange(Math.max(1, page - 1))} disabled={page === 1}>
        ‹
      </Button>
      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map((p) => (
        <Button
          key={p}
          size="sm"
          variant={p === page ? 'primary' : 'ghost'}
          onClick={() => onChange(p)}
        >
          {p.toString()}
        </Button>
      ))}
      {totalPages > 5 && <span className="text-gray-500 text-xs">…</span>}
      <Button size="sm" onClick={() => onChange(Math.min(totalPages, page + 1))} disabled={page === totalPages}>
        ›
      </Button>
    </div>
  );
};

// ─── Alerts Table ─────────────────────────────────────────────────────────────

interface AlertsTableProps {
  alerts: Alert[];
  onOpenAlert?: (alert: Alert) => void;
  pageSize?: number;
  showHeader?: boolean;
}

export const AlertsTable: React.FC<AlertsTableProps> = ({
  alerts,
  onOpenAlert,
  pageSize = 7,
  showHeader = true,
}) => {
  const [filter, setFilter] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('createdAt');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [page, setPage] = useState(1);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('desc'); }
    setPage(1);
  };

  const filtered = useMemo(() => {
    const q = filter.toLowerCase();
    return alerts
      .filter((a) =>
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.sourceIp.includes(q) ||
        a.device.toLowerCase().includes(q) ||
        a.mitreTechnique.toLowerCase().includes(q),
      )
      .sort((a, b) => {
        let cmp = 0;
        if (sortKey === 'severity') cmp = SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity];
        else if (sortKey === 'name') cmp = a.name.localeCompare(b.name);
        else cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        return sortDir === 'asc' ? cmp : -cmp;
      });
  }, [alerts, filter, sortKey, sortDir]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
      <Card padding={false}>
        {showHeader && (
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#374151]">
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                High-Priority Alerts
              </h3>
              <p className="text-[11px] text-gray-500 mt-0.5">
                {filtered.length} alerts
              </p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Filter alerts…"
                value={filter}
                onChange={(e) => { setFilter(e.target.value); setPage(1); }}
                className="bg-[#090E17] border border-[#374151] rounded-lg px-3 py-1.5 text-xs text-gray-300 placeholder:text-gray-600 outline-none focus:border-[#3B82F6] transition-colors w-48"
              />
              <Button size="sm" variant="ghost">Export</Button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <AlertsTableHeader sortKey={sortKey} sortDir={sortDir} onSort={handleSort} />
            <tbody>
              {paginated.map((alert) => (
                <AlertRow key={alert.id} alert={alert} onOpen={onOpenAlert ?? (() => {})} />
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-5 py-3 border-t border-[#374151]">
          <span className="text-[9px] text-gray-500 uppercase tracking-widest font-mono">
            Page {page} of {Math.ceil(filtered.length / pageSize)}
          </span>
          <Pagination
            page={page}
            total={filtered.length}
            perPage={pageSize}
            onChange={setPage}
          />
        </div>
      </Card>
    </motion.div>
  );
};
