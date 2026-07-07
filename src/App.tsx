import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MainLayout } from './layouts/MainLayout';
import { DashboardPage } from './pages/Dashboard/DashboardPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
});

// Placeholder page for unimplemented routes
const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex flex-col items-center justify-center h-64 gap-3">
    <div className="w-16 h-16 rounded-full bg-[#131B2B] border border-[#374151] flex items-center justify-center">
      <span className="text-3xl">🚧</span>
    </div>
    <h2 className="text-white font-bold text-lg">{title}</h2>
    <p className="text-gray-500 text-sm">This page is under construction</p>
  </div>
);

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="/logs" element={<PlaceholderPage title="Live Logs" />} />
            <Route path="/alerts" element={<PlaceholderPage title="Alerts" />} />
            <Route path="/incidents" element={<PlaceholderPage title="Incidents" />} />
            <Route path="/assets" element={<PlaceholderPage title="Assets" />} />
            <Route path="/users" element={<PlaceholderPage title="Users" />} />
            <Route path="/rules" element={<PlaceholderPage title="Detection Rules" />} />
            <Route path="/threat-intel" element={<PlaceholderPage title="Threat Intelligence" />} />
            <Route path="/hunting" element={<PlaceholderPage title="Threat Hunting" />} />
            <Route path="/cases" element={<PlaceholderPage title="Cases" />} />
            <Route path="/mitre" element={<PlaceholderPage title="MITRE ATT&CK" />} />
            <Route path="/reports" element={<PlaceholderPage title="Reports" />} />
            <Route path="/notifications" element={<PlaceholderPage title="Notifications" />} />
            <Route path="/agents" element={<PlaceholderPage title="Agents" />} />
            <Route path="/integrations" element={<PlaceholderPage title="Integrations" />} />
            <Route path="/settings" element={<PlaceholderPage title="Settings" />} />
            <Route path="/ai" element={<PlaceholderPage title="AI Assistant" />} />
            <Route path="/help" element={<PlaceholderPage title="Help" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
