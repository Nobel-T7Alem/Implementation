"use client";

import { usePathname } from 'next/navigation';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen font-sans text-slate-900 bg-slate-50">
      {/* Docked Sidebar */}
      <div className="w-64 shrink-0 hidden lg:block border-r border-slate-200 bg-white h-screen sticky top-0 z-30">
        <Sidebar />
      </div>
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <Header title={getPageTitle(pathname)} />
        {/* Generous Breathing Room */}
        <main className="flex-1 p-10 animate-fade-in">
          <div className="max-w-6xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

function getPageTitle(pathname: string) {
  switch (pathname) {
    case '/': return 'Dashboard';
    case '/farmers': return 'Farmer Profiles';
    case '/calls': return 'Call Logs';
    case '/knowledge-base': return 'Knowledge Base';
    case '/helpdesk': return 'Helpdesk';
    default: return 'Admin Panel';
  }
}
