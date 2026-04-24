'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ShoppingCart, 
  Wallet, 
  Users, 
  Calculator, 
  Truck, 
  Package, 
  ArrowRight,
  LayoutGrid,
  Settings,
  LogOut
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/dashboard/ThemeToggle';
import { useTheme } from 'next-themes';

const modules = [
  {
    id: 'comercial',
    title: 'Comercial',
    description: 'Análise de vendas, faturamento, performance de marcas e metas comerciais.',
    icon: ShoppingCart,
    href: '/comercial',
    status: 'active',
    color: 'stone'
  },
  {
    id: 'financeiro',
    title: 'Financeiro',
    description: 'Fluxo de caixa, contas a pagar/receber, DRE e indicadores de rentabilidade.',
    icon: Wallet,
    href: '/financeiro',
    status: 'active',
    color: 'stone'
  },
  {
    id: 'rh',
    title: 'Recursos Humanos',
    description: 'Gestão de headcount, turnover, folha de pagamento e clima organizacional.',
    icon: Users,
    href: '#',
    status: 'coming-soon',
    color: 'stone'
  },
  {
    id: 'contabilidade',
    title: 'Contabilidade',
    description: 'Balanço patrimonial, gestão fiscal, ativos e obrigações acessórias.',
    icon: Calculator,
    href: '#',
    status: 'coming-soon',
    color: 'stone'
  },
  {
    id: 'suprimentos',
    title: 'Suprimentos',
    description: 'Gestão de compras, homologação de fornecedores e análise de spend.',
    icon: Truck,
    href: '#',
    status: 'coming-soon',
    color: 'stone'
  },
  {
    id: 'estoque',
    title: 'Estoque',
    description: 'Giro de estoque, curva ABC, inventário e previsão de demanda.',
    icon: Package,
    href: '#',
    status: 'coming-soon',
    color: 'stone'
  }
];

export default function HubPage() {
  const { user, logout } = useAuth();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const logoSrc = resolvedTheme === 'dark' ? '/logo_white.svg' : '/logo_black.svg';

  return (
    <div className="min-h-screen bg-background relative flex flex-col">
      {/* BACKGROUND GRID */}
      <div className="fixed inset-0 pointer-events-none grid grid-cols-1 md:grid-cols-12 gap-0 z-0 h-full w-full opacity-[0.05] dark:opacity-[0.02]">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="hidden md:block md:col-span-1 border-r border-border h-full"></div>
        ))}
      </div>
      <div className="noise pointer-events-none" />

      {/* HEADER */}
      <header className="h-20 border-b border-border bg-background/60 backdrop-blur-md flex items-center justify-between px-8 md:px-12 z-20 flex-none sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-auto h-14 flex items-center justify-center transition-all duration-500 hover:scale-105 group relative px-4 py-2 rounded-xl">
            {/* AMBIENT HIGHLIGHT BEHIND LOGO */}
            <div className="absolute inset-0 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            {mounted ? (
              <Image 
                src={logoSrc} 
                alt="Logo" 
                width={200} 
                height={60} 
                className="h-11 w-auto drop-shadow-[0_4px_12px_rgba(0,0,0,0.08)] dark:drop-shadow-[0_4px_12px_rgba(255,255,255,0.08)]" 
                priority
              />
            ) : (
              <div className="h-10 w-44 bg-muted animate-pulse rounded" />
            )}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs font-bold text-foreground uppercase tracking-tight">{user?.name || 'Usuário'}</span>
            <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest">{user?.email}</span>
          </div>
          <div className="h-8 w-px bg-border mx-1 hidden sm:block" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <Settings size={18} />
            </Button>
            <Button variant="ghost" size="icon" onClick={logout} className="text-muted-foreground hover:text-red-600">
              <LogOut size={18} />
            </Button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 z-10 p-8 md:p-12 max-w-[1400px] mx-auto w-full animate-in fade-in duration-700 slide-in-from-bottom-4">
        <div className="mb-12">
          <Badge variant="outline" className="mb-4 border-stone-200 dark:border-stone-800 text-[10px] font-mono uppercase tracking-widest px-3 py-1">
            Selecione uma Área
          </Badge>
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground">
            Central de <span className="text-muted-foreground font-light italic">Inteligência</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl text-sm md:text-base leading-relaxed">
            Bem-vindo ao ecossistema Hub Analytics. Escolha o módulo de dados desejado para iniciar sua análise estratégica e operacional.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 pb-12">
          {modules.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="p-8 border-t border-border z-10 flex flex-col sm:flex-row items-center justify-between gap-4 flex-none bg-background/80 backdrop-blur-sm">
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-[0.2em]">
          &copy; 2026 HUB ANALYTICS &bull; SISTEMA DE GESTÃO INTEGRADA
        </p>
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-mono text-green-600 bg-green-500/10 px-2 py-1 rounded-full uppercase font-bold animate-pulse">
            Sincronizado
          </span>
          <span className="text-[10px] font-mono text-muted-foreground uppercase">
            v2.1.0-STABLE
          </span>
        </div>
      </footer>
    </div>
  );
}

function ModuleCard({ module }: { module: any }) {
  const isActive = module.status === 'active';
  
  const content = (
    <Card className={cn(
      "group relative overflow-hidden border-border transition-all duration-500 bg-card",
      isActive ? "hover:border-foreground hover:shadow-2xl cursor-pointer" : "opacity-60 grayscale border-dashed"
    )}>
      <CardHeader className="pb-4">
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-500 shadow-sm",
          isActive 
            ? "bg-stone-900 text-white group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground dark:group-hover:bg-stone-100 dark:group-hover:text-stone-900 group-hover:shadow-primary/20" 
            : "bg-muted text-muted-foreground"
        )}>
          <module.icon size={24} />
        </div>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-display font-bold tracking-tight">{module.title}</CardTitle>
          {!isActive && (
            <Badge variant="secondary" className="text-[8px] font-mono uppercase px-1.5 py-0">Em Breve</Badge>
          )}
        </div>
        <CardDescription className="text-xs leading-relaxed line-clamp-2 mt-2">
          {module.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0 pb-6 flex items-center justify-between">
        <div className="h-px flex-1 bg-border/50 mr-4 group-hover:bg-foreground/20 transition-colors" />
        {isActive ? (
          <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">
            Acessar <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        ) : (
          <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground/50">Bloqueado</div>
        )}
      </CardContent>
      
      {/* SHIMMER EFFECT FOR ACTIVE CARDS */}
      {isActive && (
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity duration-700 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full" />
      )}
    </Card>
  );

  if (isActive) {
    return <Link href={module.href}>{content}</Link>;
  }

  return content;
}
