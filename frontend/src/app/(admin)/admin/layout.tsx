'use strict';
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, Building2, MessageSquare, LogOut, Loader2, User, Menu, X } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [adminUser, setAdminUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Check login state
  useEffect(() => {
    // Skip auth check if we are on the login page itself
    if (pathname === '/admin/login') {
      setIsAuthenticated(false);
      setLoading(false);
      return;
    }

    const token = localStorage.getItem('admin_token');
    const userStr = localStorage.getItem('admin_user');

    if (!token) {
      router.push('/admin/login');
    } else {
      setIsAuthenticated(true);
      if (userStr) {
        setAdminUser(JSON.parse(userStr));
      }
      setLoading(false);
    }
  }, [pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    router.push('/admin/login');
  };

  const navLinks = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Properties', href: '/admin/properties', icon: Building2 },
    { name: 'Leads & Inquiries', href: '/admin/leads', icon: MessageSquare },
  ];

  const isLinkActive = (path: string) => pathname === path;

  // Render pure login screen if we are on admin/login page
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // Loader screen while validating token
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center space-y-4">
        <Loader2 className="h-10 w-10 text-teal-600 animate-spin" />
        <p className="text-slate-400 text-sm font-semibold">Validating session...</p>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      
      {/* Mobile Top Header */}
      <header className="md:hidden bg-slate-900 text-white px-4 py-3 flex justify-between items-center shadow-md">
        <div className="flex items-center space-x-2">
          <Building2 className="h-6 w-6 text-primary" />
          <span className="font-extrabold text-sm tracking-wider">DEALER ADMIN</span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-slate-300 hover:text-white"
        >
          {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Sidebar Panel - Desktop & Mobile Drawer */}
      <aside className={`bg-slate-900 text-white w-64 shrink-0 p-6 flex flex-col justify-between fixed md:relative inset-y-0 left-0 z-40 transform transition-transform duration-200 md:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="space-y-8">
          {/* Logo and close button */}
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Building2 className="h-6 w-6 text-primary" />
              <span className="font-extrabold text-base tracking-wider text-white">
                PRIME ADMIN
              </span>
            </Link>
            <button className="md:hidden text-slate-400" onClick={() => setSidebarOpen(false)}>
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Admin User Info Tag */}
          {adminUser && (
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700/50 flex items-center space-x-3">
              <div className="bg-primary/20 text-primary p-2 rounded-lg">
                <User className="h-5 w-5" />
              </div>
              <div className="overflow-hidden">
                <p className="font-bold text-xs text-white truncate">{adminUser.name}</p>
                <span className="text-[10px] uppercase font-bold text-slate-400">Agent Admin</span>
              </div>
            </div>
          )}

          {/* Links list */}
          <nav className="space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-bold transition-all duration-200 ${
                    isLinkActive(link.href)
                      ? 'bg-primary text-white shadow-md'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout at bottom */}
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-sm font-bold text-rose-400 hover:bg-rose-500/10 transition-colors mt-8 cursor-pointer"
        >
          <LogOut className="h-4.5 w-4.5" />
          <span>Exit Portal</span>
        </button>

      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-4 md:p-10 overflow-y-auto">
        {children}
      </main>

    </div>
  );
}
