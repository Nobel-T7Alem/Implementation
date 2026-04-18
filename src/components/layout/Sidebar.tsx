"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Farmer Profiles', path: '/farmers' },
  { label: 'Call Logs', path: '/calls' },
  { label: 'Knowledge Base', path: '/knowledge-base' },
  { label: 'Helpdesk', path: '/helpdesk' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col h-full">
      {/* Brand */}
      <div className="h-16 px-6 flex items-center mb-6 mt-2">
        <h1 className="text-lg font-medium text-green-700">
          Farmer Advisory Admin
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
          
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors
                ${
                  isActive
                    ? 'bg-green-50 text-green-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
