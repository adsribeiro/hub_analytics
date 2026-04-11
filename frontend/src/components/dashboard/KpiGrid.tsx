'use client';

import React from 'react';
import { DollarSign, ShoppingBag, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { FlashlightCard } from './FlashlightCard';
import { cn } from '@/lib/utils';

interface KpiValue {
  value: number;
  delta: number;
}

interface OverviewData {
  sales: KpiValue;
  orders: KpiValue;
  clients: KpiValue;
  avg_ticket: KpiValue;
  period: string;
}

interface KpiGridProps {
  data: OverviewData;
}

export const KpiGrid = ({ data }: KpiGridProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const renderDelta = (delta: number) => {
    const isPositive = delta > 0;
    const isNeutral = delta === 0;

    if (isNeutral) return null;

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
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {/* SALES HERO */}
      <FlashlightCard className="px-5 py-6">
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">Faturamento Total</span>
          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-black/10">
             <DollarSign size={14} />
          </div>
        </div>
        <div className="mt-4 overflow-hidden">
          <div className="text-2xl xl:text-3xl font-display font-bold break-all leading-tight text-foreground">
            {formatCurrency(data.sales.value)}
          </div>
          {renderDelta(data.sales.delta)}
        </div>
      </FlashlightCard>

      {/* ORDERS */}
      <FlashlightCard className="px-5 py-6">
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">Pedidos Realizados</span>
          <div className="w-8 h-8 rounded-full bg-muted text-foreground flex items-center justify-center shrink-0">
             <ShoppingBag size={14} />
          </div>
        </div>
        <div className="mt-4">
          <div className="text-2xl xl:text-3xl font-display font-bold leading-tight text-foreground">
            {data.orders.value.toLocaleString()}
          </div>
          {renderDelta(data.orders.delta)}
        </div>
      </FlashlightCard>

      {/* CLIENTS */}
      <FlashlightCard className="px-5 py-6">
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">Base de Clientes</span>
          <div className="w-8 h-8 rounded-full bg-muted text-foreground flex items-center justify-center shrink-0">
             <Users size={14} />
          </div>
        </div>
        <div className="mt-4">
          <div className="text-2xl xl:text-3xl font-display font-bold leading-tight text-foreground">
            {data.clients.value.toLocaleString()}
          </div>
          {renderDelta(data.clients.delta)}
        </div>
      </FlashlightCard>

      {/* AVG TICKET */}
      <FlashlightCard className="px-5 py-6">
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">Ticket Médio</span>
          <div className="w-8 h-8 rounded-full bg-muted text-foreground flex items-center justify-center shrink-0">
             <TrendingUp size={14} />
          </div>
        </div>
        <div className="mt-4">
          <div className="text-2xl xl:text-3xl font-display font-bold leading-tight text-foreground">
            {formatCurrency(data.avg_ticket.value)}
          </div>
          {renderDelta(data.avg_ticket.delta)}
        </div>
      </FlashlightCard>
    </div>
  );
};
