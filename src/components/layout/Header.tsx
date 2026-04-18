"use client";

import { useRouter } from 'next/navigation';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const router = useRouter();

  const handleLogout = () => {
    // In a real app, clear tokens here
    localStorage.removeItem('isLoggedIn');
    router.push('/login');
  };

  return (
    <header className="h-16 px-8 flex items-center justify-between sticky top-0 z-20 shrink-0 bg-white border-b border-slate-200">
      <h2 className="text-lg font-medium text-slate-900">
        {title}
      </h2>
      
      <div>
        <button
          onClick={handleLogout}
          className="px-4 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
