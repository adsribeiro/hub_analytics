'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  FileBarChart, 
  LogOut,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';

const sidebarItems = [
  { name: 'Visão Geral', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Vendas', href: '/dashboard/sales', icon: ShoppingCart },
  { name: 'Produtos', href: '/dashboard/products', icon: Package },
  { name: 'Relatórios', href: '/dashboard/reports', icon: FileBarChart },
];

const adminItems = [
  { name: 'Usuários', href: '/dashboard/users', icon: ShieldCheck },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  return (
    <div className="flex min-h-screen bg-[#F4F4F1] overflow-hidden">
      {/* VERTICAL GRID LINES BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none grid grid-cols-1 md:grid-cols-12 gap-0 z-0 h-full w-full opacity-[0.15]">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="hidden md:block md:col-span-1 border-r border-stone-400 h-full"></div>
        ))}
      </div>

      {/* Sidebar */}
      <aside className="w-64 border-r border-stone-200 bg-white/40 backdrop-blur-xl z-50 flex flex-col relative">
        <div className="p-8 flex items-center gap-3 border-b border-stone-200">
          <div className="w-8 h-8 bg-stone-900 text-white flex items-center justify-center rounded-sm">
             <div className="w-4 h-4 border-2 border-white rotate-45" />
          </div>
          <span className="font-display font-medium tracking-tight text-lg">AURA<span className="text-stone-400">.CORE</span></span>
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-4">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center justify-between px-4 py-3 rounded-sm transition-all group relative overflow-hidden",
                  isActive 
                    ? "bg-stone-900 text-white shadow-lg shadow-stone-900/10" 
                    : "text-stone-500 hover:text-stone-900 hover:bg-white"
                )}
              >
                <div className="flex items-center gap-3 relative z-10">
                  <item.icon size={18} />
                  <span className="text-xs font-mono uppercase tracking-widest">{item.name}</span>
                </div>
                {isActive && <ChevronRight size={14} className="relative z-10" />}
              </Link>
            );
          })}

          {user?.is_superuser && (
            <>
              <div className="pt-4 pb-2 px-4">
                <p className="text-[10px] font-mono uppercase text-stone-400 tracking-widest">Administração</p>
              </div>
              {adminItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 rounded-sm transition-all group relative overflow-hidden",
                      isActive 
                        ? "bg-stone-900 text-white shadow-lg shadow-stone-900/10" 
                        : "text-stone-500 hover:text-stone-900 hover:bg-white"
                    )}
                  >
                    <div className="flex items-center gap-3 relative z-10">
                      <item.icon size={18} />
                      <span className="text-xs font-mono uppercase tracking-widest">{item.name}</span>
                    </div>
                    {isActive && <ChevronRight size={14} className="relative z-10" />}
                  </Link>
                );
              })}
            </>
          )}
        </nav>

        <div className="p-4 border-t border-stone-300 bg-white/30 backdrop-blur-sm">
          <div className="mb-4 px-4">
            <p className="text-[10px] font-mono uppercase text-stone-400">Autenticado como</p>
            <p className="text-sm font-display font-medium text-stone-900 truncate">{user?.name}</p>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 text-stone-500 hover:text-red-600 transition-colors font-mono text-xs uppercase tracking-widest"
          >
            <LogOut size={18} />
            Sair do Sistema
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative z-10 overflow-y-auto bg-grid">
        <header className="h-16 border-b border-stone-300 bg-white/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-40">
           <div className="flex items-center gap-2">
             <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
             <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500">Sistema v2.0 Live</span>
           </div>
           <div className="text-xs font-mono text-stone-400">
             {new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
           </div>
        </header>
        
        <div className="p-8 max-w-[1400px] mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
