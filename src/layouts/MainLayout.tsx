import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar/Sidebar';
import { Navbar } from '../components/layout/Navbar/Navbar';

export const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#090E17] text-white">
      <Navbar onToggleSidebar={() => setCollapsed((c) => !c)} />
      <Sidebar collapsed={collapsed} />

      <main
        className="transition-all duration-300 pt-14"
        style={{ marginLeft: collapsed ? 68 : 240 }}
      >
        <div className="min-h-[calc(100vh-3.5rem)] p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
