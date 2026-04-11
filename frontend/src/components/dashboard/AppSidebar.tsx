'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  FileBarChart, 
  LogOut,
  ShieldCheck,
  TrendingUp,
  Map,
  ChevronRight
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar';

const sidebarItems = [
  { name: 'Visão Geral', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Vendas', href: '/dashboard/sales', icon: ShoppingCart },
  { name: 'Produtos', href: '/dashboard/products', icon: Package },
  { name: 'Comissões', href: '/dashboard/commissions', icon: TrendingUp },
  { name: 'Análise Regional', href: '/dashboard/regional', icon: Map },
  { name: 'Relatórios', href: '/dashboard/reports', icon: FileBarChart },
];

const adminItems = [
  { name: 'Usuários', href: '/dashboard/users', icon: ShieldCheck },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  return (
    <Sidebar variant="sidebar" collapsible="icon" className="bg-sidebar text-sidebar-foreground border-sidebar-border">
      <SidebarHeader className="h-16 border-b border-sidebar-border flex items-center group-data-[collapsible=icon]:justify-center px-4 overflow-hidden">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 bg-sidebar-primary text-sidebar-primary-foreground flex items-center justify-center rounded-sm shrink-0 shadow-lg shadow-black/10 transition-all duration-500 [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] group-data-[collapsible=icon]:scale-90 group-data-[collapsible=icon]:m-0">
             <div className="w-4.5 h-4.5 border-2 border-current rotate-45" />
          </div>
          <span className="font-display font-bold tracking-tight text-lg group-data-[collapsible=icon]:hidden whitespace-nowrap text-sidebar-foreground animate-in fade-in slide-in-from-left-2 duration-500">
            AURA<span className="opacity-50">.CORE</span>
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent className="custom-scrollbar overflow-x-hidden">
        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden font-mono text-[10px] uppercase tracking-widest opacity-50 px-4 mt-4 mb-2 text-sidebar-foreground">Navegação</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {sidebarItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <SidebarMenuItem key={item.name} className="px-2 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
                    <SidebarMenuButton 
                      isActive={isActive}
                      tooltip={item.name}
                      render={<Link href={item.href} />}
                      className={cn(
                        "h-11 transition-all duration-500 [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] flex items-center group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-11 group-data-[collapsible=icon]:rounded-xl",
                        isActive 
                          ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md shadow-black/5 hover:bg-sidebar-primary hover:opacity-90" 
                          : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                      )}
                    >
                      <item.icon className="shrink-0" />
                      <span className="group-data-[collapsible=icon]:hidden font-mono uppercase tracking-widest text-[10px] ml-3 font-semibold whitespace-nowrap">
                        {item.name}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {user?.is_superuser && (
          <SidebarGroup className="mt-4">
            <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden font-mono text-[10px] uppercase tracking-widest opacity-50 px-4 mb-2 text-sidebar-foreground">Administração</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                {adminItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <SidebarMenuItem key={item.name} className="px-2 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
                      <SidebarMenuButton 
                        isActive={isActive}
                        tooltip={item.name}
                        render={<Link href={item.href} />}
                        className={cn(
                          "h-11 transition-all duration-500 [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] flex items-center group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-11 group-data-[collapsible=icon]:rounded-xl",
                          isActive 
                            ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md shadow-black/5 hover:bg-sidebar-primary hover:opacity-90" 
                            : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                        )}
                      >
                        <item.icon className="shrink-0" />
                        <span className="group-data-[collapsible=icon]:hidden font-mono uppercase tracking-widest text-[10px] ml-3 font-semibold whitespace-nowrap">
                          {item.name}
                        </span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4 group-data-[collapsible=icon]:p-2 overflow-hidden mt-auto">
        <div className="px-2 mb-4 group-data-[collapsible=icon]:hidden">
          <p className="text-[9px] font-mono uppercase opacity-50 tracking-tighter text-sidebar-foreground">Sessão Ativa</p>
          <p className="text-xs font-display font-bold text-sidebar-foreground truncate">{user?.name}</p>
        </div>
        
        <SidebarMenu>
          <SidebarMenuItem className="px-2 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
            <SidebarMenuButton 
              onClick={logout}
              tooltip="Encerrar Sessão"
              className="h-11 text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10 transition-all duration-500 [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] flex items-center group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-11 group-data-[collapsible=icon]:rounded-xl"
            >
              <LogOut className="size-5 shrink-0" />
              <span className="group-data-[collapsible=icon]:hidden font-mono uppercase tracking-widest text-[10px] ml-3 font-semibold whitespace-nowrap">Sair</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
