'use client';

import React from 'react';
import { DollarSign, ShoppingBag, Package, TrendingUp, ArrowUpRight } from 'lucide-react';
import { FlashlightCard } from './FlashlightCard';

interface OverviewData {
  total_sales: number;
  total_orders: number;
  unique_products: number;
  avg_ticket: number;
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

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <FlashlightCard className="px-5 py-6">
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400">Total Faturado</span>
          <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-900 shrink-0">
             <DollarSign size={16} />
          </div>
        </div>
        <div className="mt-4 overflow-hidden">
          <div className="text-2xl xl:text-3xl font-display font-bold break-all leading-tight">
            {formatCurrency(data.total_sales)}
          </div>
          <p className="text-[10px] font-mono text-green-600 mt-1 flex items-center gap-1">
            +12.5% vs mês anterior <ArrowUpRight size={10} />
          </p>
        </div>
      </FlashlightCard>

      <FlashlightCard className="px-5 py-6">
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400">Pedidos</span>
          <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-900 shrink-0">
             <ShoppingBag size={16} />
          </div>
        </div>
        <div className="mt-4">
          <div className="text-2xl xl:text-3xl font-display font-bold leading-tight">
            {data.total_orders.toLocaleString()}
          </div>
          <p className="text-[10px] font-mono text-green-600 mt-1 flex items-center gap-1">
            +5.2% vs mês anterior <ArrowUpRight size={10} />
          </p>
        </div>
      </FlashlightCard>

      <FlashlightCard className="px-5 py-6">
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400">Produtos</span>
          <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-900 shrink-0">
             <Package size={16} />
          </div>
        </div>
        <div className="mt-4">
          <div className="text-2xl xl:text-3xl font-display font-bold leading-tight">
            {data.unique_products.toLocaleString()}
          </div>
          <p className="text-[10px] font-mono text-stone-400 mt-1 uppercase tracking-widest">Itens únicos</p>
        </div>
      </FlashlightCard>

      <FlashlightCard className="px-5 py-6">
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400">Ticket Médio</span>
          <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-900 shrink-0">
             <TrendingUp size={16} />
          </div>
        </div>
        <div className="mt-4">
          <div className="text-2xl xl:text-3xl font-display font-bold leading-tight">
            {formatCurrency(data.avg_ticket)}
          </div>
          <p className="text-[10px] font-mono text-green-600 mt-1 flex items-center gap-1">
            +2.1% vs mês anterior <ArrowUpRight size={10} />
          </p>
        </div>
      </FlashlightCard>
    </div>
  );
};
