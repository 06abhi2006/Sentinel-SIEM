import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Activity, AlertTriangle, Flame, Server, Users,
  Shield, Radar, Crosshair, FolderOpen, Grid3X3, BarChart2,
  Bell, Cpu, Plug, Settings, Bot, HelpCircle, LogOut, ShieldCheck,
} from 'lucide-react';
import { cn } from '../../../utils/formatters';

// ─── Nav Item Config ──────────────────────────────────────────────────────────

interface NavItemConfig {
  id: string;
  label: string;
  icon: React.ElementType;
  path: string;
  badge?: string | number;
  badgeVariant?: 'critical' | 'warning' | 'live' | 'ai';
  section?: string;
}

const NAV_SECTIONS: Array<{ section: string; items: NavItemConfig[] }> = [
  {
    section: 'CORE',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
      { id: 'live-logs', label: 'Live Logs', icon: Activity, path: '/logs', badge: 'LIVE', badgeVariant: 'live' },
      { id: 'alerts', label: 'Alerts', icon: AlertTriangle, path: '/alerts', badge: 47, badgeVariant: 'critical' },
      { id: 'incidents', label: 'Incidents', icon: Flame, path: '/incidents', badge: 8, badgeVariant: 'warning' },
    ],
  },
  {
    section: 'ASSETS',
    items: [
      { id: 'assets', label: 'Assets', icon: Server, path: '/assets' },
      { id: 'users', label: 'Users', icon: Users, path: '/users' },
    ],
  },
  {
    section: 'DETECTION',
    items: [
      { id: 'rules', label: 'Detection Rules', icon: Shield, path: '/rules' },
      { id: 'threat-intel', label: 'Threat Intel', icon: Radar, path: '/threat-intel', badge: 3, badgeVariant: 'warning' },
      { id: 'hunting', label: 'Threat Hunting', icon: Crosshair, path: '/hunting' },
      { id: 'cases', label: 'Cases', icon: FolderOpen, path: '/cases' },
      { id: 'mitre', label: 'MITRE ATT&CK', icon: Grid3X3, path: '/mitre' },
    ],
  },
  {
    section: 'REPORTING',
    items: [
      { id: 'reports', label: 'Reports', icon: BarChart2, path: '/reports' },
      { id: 'notifications', label: 'Notifications', icon: Bell, path: '/notifications', badge: 12, badgeVariant: 'critical' },
    ],
  },
  {
    section: 'INFRA',
    items: [
      { id: 'agents', label: 'Agents', icon: Cpu, path: '/agents' },
      { id: 'integrations', label: 'Integrations', icon: Plug, path: '/integrations' },
      { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
    ],
  },
];

const BADGE_STYLES: Record<string, string> = {
  critical: 'bg-red-500/20 text-red-400 border border-red-500/30',
  warning: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
  live: 'bg-green-500/20 text-green-400 border border-green-500/30 animate-pulse',
  ai: 'bg-[#3B82F6]/20 text-[#3B82F6] border border-[#3B82F6]/30',
};

// ─── Nav Item ─────────────────────────────────────────────────────────────────

interface NavItemProps {
  item: NavItemConfig;
  collapsed: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ item, collapsed }) => {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      title={collapsed ? item.label : undefined}
      className={({ isActive }) =>
        cn(
          'group relative flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200',
          'hover:bg-white/5',
          isActive
            ? 'bg-[#3B82F6]/10 text-[#3B82F6] shadow-[0_0_15px_rgba(59,130,246,0.2)] border border-[#3B82F6]/20'
            : 'text-gray-500 hover:text-white border border-transparent',
        )
      }
    >
      <Icon size={18} className="shrink-0" />

      {!collapsed && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs font-medium whitespace-nowrap"
        >
          {item.label}
        </motion.span>
      )}

      {!collapsed && item.badge !== undefined && (
        <span
          className={cn(
            'ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded tracking-wide uppercase',
            BADGE_STYLES[item.badgeVariant ?? 'critical'],
          )}
        >
          {item.badge}
        </span>
      )}

      {collapsed && item.badge !== undefined && (
        <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-red-500 border border-[#090E17]" />
      )}

      {collapsed && (
        <div className="absolute left-full ml-3 z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-[#1E293B] border border-[#374151] text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap shadow-xl">
            {item.label}
          </div>
        </div>
      )}
    </NavLink>
  );
};

// ─── Sidebar ──────────────────────────────────────────────────────────────────

interface SidebarProps {
  collapsed: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 240 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed top-0 left-0 h-full z-30 flex flex-col bg-[#111827] border-r border-[#374151] overflow-hidden"
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-4 h-14 border-b border-[#374151] shrink-0">
        <div className="w-8 h-8 bg-[#3B82F6] rounded-lg flex items-center justify-center shadow-[0_0_12px_rgba(59,130,246,0.4)] shrink-0">
          <ShieldCheck size={16} className="text-white" />
        </div>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-w-0"
          >
            <span className="text-sm font-bold text-white tracking-tight">
              Sentinel <span className="text-[#3B82F6]">SIEM</span>
            </span>
          </motion.div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-2 py-4 space-y-5 custom-scrollbar">
        {NAV_SECTIONS.map(({ section, items }) => (
          <div key={section}>
            {!collapsed && (
              <p className="text-[9px] font-bold text-gray-600 uppercase tracking-widest px-3 mb-1.5">
                {section}
              </p>
            )}
            <div className="space-y-0.5">
              {items.map((item) => (
                <NavItem key={item.id} item={item} collapsed={collapsed} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-[#374151] px-2 py-3 space-y-0.5 shrink-0">
        <NavItem
          item={{ id: 'ai', label: 'AI Assistant', icon: Bot, path: '/ai', badge: 'NEW', badgeVariant: 'ai' }}
          collapsed={collapsed}
        />
        <NavItem
          item={{ id: 'help', label: 'Help', icon: HelpCircle, path: '/help' }}
          collapsed={collapsed}
        />
        <button
          className={cn(
            'flex items-center gap-3 w-full px-3 py-2 rounded-xl',
            'text-gray-500 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200',
          )}
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span className="text-xs font-medium">Logout</span>}
        </button>
      </div>
    </motion.aside>
  );
};
