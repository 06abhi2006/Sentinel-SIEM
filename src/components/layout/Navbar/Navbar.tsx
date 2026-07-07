import React, { useState } from 'react';
import { Menu, Search, Bell, Zap, Sun, ChevronDown, Layers } from 'lucide-react';
import { useClocks } from '../../../hooks/useClocks';
import { StatusBadge } from '../../common/StatusBadge/StatusBadge';
import { cn } from '../../../utils/formatters';

interface NavbarProps {
  onToggleSidebar: () => void;
}

// ─── Search Bar ───────────────────────────────────────────────────────────────

const SearchBar: React.FC = () => {
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative flex-1 max-w-[480px]">
      <div
        className={cn(
          'flex items-center gap-3 px-4 py-2 rounded-lg border transition-all duration-200',
          'bg-[#090E17] text-sm',
          focused
            ? 'border-[#3B82F6] ring-1 ring-[#3B82F6]/30'
            : 'border-[#374151]',
        )}
      >
        <Search size={14} className="text-gray-500 shrink-0" />
        <input
          type="text"
          placeholder="Search IPs, hosts, users, alerts, hashes…"
          className="flex-1 bg-transparent text-gray-300 placeholder:text-gray-600 outline-none text-xs"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        <kbd className="hidden sm:inline-flex text-[9px] text-gray-600 bg-[#1E293B] border border-[#374151] px-1.5 py-0.5 rounded font-mono">
          ⌘K
        </kbd>
      </div>
    </div>
  );
};

// ─── Clock Display ────────────────────────────────────────────────────────────

const ClockDisplay: React.FC = () => {
  const { utc, local } = useClocks();

  return (
    <div className="hidden lg:flex items-center gap-4 text-[10px] font-mono">
      <div className="flex flex-col items-end leading-tight">
        <span className="text-gray-600 uppercase tracking-widest">UTC</span>
        <span className="text-gray-300">{utc}</span>
      </div>
      <div className="w-px h-6 bg-[#374151]" />
      <div className="flex flex-col items-end leading-tight">
        <span className="text-gray-600 uppercase tracking-widest">LOCAL</span>
        <span className="text-gray-300">{local}</span>
      </div>
    </div>
  );
};

// ─── User Profile ─────────────────────────────────────────────────────────────

const UserProfile: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-2.5 hover:bg-white/5 px-3 py-1.5 rounded-lg transition-colors"
      >
        <div className="w-7 h-7 rounded-full bg-[#3B82F6] flex items-center justify-center text-white text-xs font-bold shrink-0">
          AK
        </div>
        <div className="hidden sm:flex flex-col items-start leading-tight">
          <span className="text-xs font-medium text-white">Alex Kim</span>
          <span className="text-[9px] text-[#3B82F6] uppercase tracking-wide">SOC Analyst L2</span>
        </div>
        <ChevronDown size={12} className="text-gray-500" />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-[#1E293B] border border-[#374151] rounded-xl shadow-xl z-50 py-1 overflow-hidden">
          {['My Profile', 'API Keys', 'Preferences', '—', 'Logout'].map((item) =>
            item === '—' ? (
              <div key="divider" className="my-1 border-t border-[#374151]" />
            ) : (
              <button
                key={item}
                className={cn(
                  'w-full text-left px-4 py-2 text-xs transition-colors',
                  item === 'Logout'
                    ? 'text-red-400 hover:bg-red-500/10'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white',
                )}
                onClick={() => setOpen(false)}
              >
                {item}
              </button>
            ),
          )}
        </div>
      )}
    </div>
  );
};

// ─── Navbar ───────────────────────────────────────────────────────────────────

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  return (
    <header className="fixed top-0 right-0 left-0 z-20 h-14 flex items-center gap-4 px-4 border-b border-[#374151] bg-[#111827]/95 backdrop-blur-md">
      <button
        onClick={onToggleSidebar}
        className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors shrink-0"
        aria-label="Toggle sidebar"
      >
        <Menu size={18} />
      </button>

      <SearchBar />

      <div className="flex items-center gap-2 ml-auto">
        <div className="hidden md:flex items-center gap-2 mr-2">
          <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
            <Layers size={12} />
            <select className="bg-transparent text-gray-400 outline-none cursor-pointer text-[10px]">
              <option>HQ – North America</option>
              <option>EMEA Region</option>
            </select>
          </div>
          <div className="w-px h-4 bg-[#374151]" />
          <StatusBadge status="online" label="Production" pulse />
        </div>

        <ClockDisplay />

        <div className="w-px h-6 bg-[#374151] hidden lg:block" />

        <button className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
          <Sun size={16} />
        </button>

        <button className="relative p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 border border-[#111827]" />
        </button>

        <button className="p-2 rounded-lg text-gray-400 hover:text-[#3B82F6] hover:bg-[#3B82F6]/10 transition-colors">
          <Zap size={16} />
        </button>

        <div className="w-px h-6 bg-[#374151]" />
        <UserProfile />
      </div>
    </header>
  );
};
