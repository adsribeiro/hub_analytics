'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { financialMocks } from '@/lib/mocks/financeiro';
import { FlashlightCard } from '@/components/dashboard/FlashlightCard';
import { FinancialCharts } from '@/components/dashboard/FinancialCharts';
import { 
  DollarSign, 
  TrendingDown, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Info
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export default function FinanceiroPage() {
  const [data, setData] = useState(financialMocks);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const renderDelta = (delta: number) => {
    const isPositive = delta > 0;
    return (
      <p className={cn(
        "text-[10px] font-mono mt-1 flex items-center gap-1 font-bold",
        isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
      )}>
        {isPositive ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
        {Math.abs(delta)}% <span className="font-normal text-muted-foreground ml-1">vs mês ant.</span>
      </p>
    );
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700 slide-in-from-bottom-2">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
           <div className="flex items-center gap-2 mb-2">
             <Badge className="bg-blue-600 text-white border-none text-[9px] font-mono uppercase tracking-tighter rounded">Financeiro</Badge>
             <span className="text-[10px] font-mono uppercase text-stone-400 tracking-widest">Controladoria / Visão Geral</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-stone-900 dark:text-stone-100">
             Saúde <span className="text-stone-300 dark:text-stone-600 font-light italic">Financeira</span>
           </h1>
        </div>
      </div>

      {/* AI INSIGHTS BAR */}
      <div className="grid gap-4 md:grid-cols-3">
        {data.insights.map((insight, i) => (
          <div 
            key={i} 
            className={cn(
              "flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md transition-all hover:shadow-lg",
              insight.type === 'success' && "bg-green-50/50 border-green-100 text-green-900 dark:bg-green-900/20 dark:border-green-800 dark:text-green-100",
              insight.type === 'warning' && "bg-amber-50/50 border-amber-100 text-amber-900 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-100",
              insight.type === 'info' && "bg-blue-50/50 border-blue-100 text-blue-900 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-100"
            )}
          >
            <div className="mt-0.5">
              {insight.type === 'success' && <CheckCircle2 size={16} />}
              {insight.type === 'warning' && <AlertCircle size={16} />}
              {insight.type === 'info' && <Info size={16} />}
            </div>
            <p className="text-xs font-medium leading-relaxed uppercase tracking-tight">
              {insight.text}
            </p>
          </div>
        ))}
      </div>

      {/* FINANCIAL KPIs */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(data.kpis).map(([key, kpi]) => (
          <FlashlightCard key={key} className="px-5 py-6">
            <div className="flex flex-row items-center justify-between space-y-0 pb-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">{kpi.label}</span>
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shadow-lg shadow-black/10",
                key === 'revenues' ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
              )}>
                {key === 'revenues' ? <DollarSign size={14} /> : key === 'expenses' ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
              </div>
            </div>
            <div className="mt-4">
              <div className="text-2xl xl:text-3xl font-display font-bold leading-tight text-foreground">
                {kpi.type === 'currency' ? formatCurrency(kpi.value) : `${kpi.value}%`}
              </div>
              {renderDelta(kpi.delta)}
            </div>
          </FlashlightCard>
        ))}
      </div>

      {/* ANALYTICS SECTION */}
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-stone-400 font-bold">Fluxo & Custos</h2>
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
        </div>
        
        <FinancialCharts cashFlow={data.cashFlow} expenses={data.expensesByCategory} />
      </div>
    </div>
  );
}
