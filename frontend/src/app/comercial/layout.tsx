'use client';

import React, { useEffect, useState } from 'react';
import { AppSidebar } from '@/components/dashboard/AppSidebar';
import { SidebarProvider, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { AdvancedFilters } from '@/components/dashboard/AdvancedFilters';
import { ThemeToggle } from '@/components/dashboard/ThemeToggle';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    setMounted(false); // Reset to force re-render on mount
    setMounted(true);
  }, []);

  // Use a second useEffect to handle client-side redirect as a fallback
  useEffect(() => {
    if (mounted && !isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [mounted, isLoading, isAuthenticated, router]);

  // Don't render anything if we're clearly not authenticated on the client
  if (mounted && !isLoading && !isAuthenticated) {
    return <div className="min-h-screen bg-background" />;
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="flex flex-col min-w-0 bg-background relative overflow-hidden h-screen transition-colors duration-500">
        {/* BACKGROUND GRID */}
        <div className="absolute inset-0 pointer-events-none grid grid-cols-1 md:grid-cols-12 gap-0 z-0 h-full w-full opacity-[0.08] dark:opacity-[0.03]">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="hidden md:block md:col-span-1 border-r border-border h-full"></div>
          ))}
        </div>

        <header className="h-16 border-b border-border bg-background/60 backdrop-blur-md flex items-center justify-between px-6 flex-none z-40">
           <div className="flex items-center gap-4">
             <SidebarTrigger className="hover:bg-accent text-muted-foreground transition-colors" />
             <div className="h-4 w-px bg-border mx-1 hidden md:block" />
             <div className="flex items-center gap-2">
               <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.4)]"></span>
               <span className="text-[10px] font-mono uppercase tracking-widest text-foreground font-bold">Live Analytics</span>
             </div>
           </div>

           <div className="flex items-center gap-6">
             {/* SESSION INFO */}
             <div className="hidden sm:flex flex-col items-end">
               <span className="text-[10px] font-bold text-foreground uppercase tracking-tight">{user?.name}</span>
               <span className="text-[8px] font-mono text-muted-foreground uppercase tracking-widest">{user?.email}</span>
             </div>
             
             <div className="h-6 w-px bg-border hidden sm:block" />
             
             <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest hidden lg:block">
               {mounted ? new Date().toLocaleDateString('pt-BR', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }) : '---'}
             </div>

             <div className="flex items-center gap-2">
               <ThemeToggle />
               <React.Suspense fallback={<div className="h-9 w-24 bg-muted animate-pulse rounded-md" />}>
                 <AdvancedFilters />
               </React.Suspense>
             </div>
           </div>
        </header>
        
        <main className="flex-1 overflow-y-auto bg-grid relative scroll-smooth z-10 custom-scrollbar">
          <div className="p-6 md:p-10 max-w-[1600px] mx-auto w-full">
            {children}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
