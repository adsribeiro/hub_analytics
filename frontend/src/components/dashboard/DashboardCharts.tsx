'use client';

import React, { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Cell
} from 'recharts';
import { FlashlightCard } from './FlashlightCard';

interface SalesData {
  ANO_MES: string;
  sales: number;
  NOMMAR?: string;
}

interface DashboardChartsProps {
  monthlySales: SalesData[];
  brandSales: SalesData[];
}

const COLORS = ['#1c1917', '#78716c', '#a8a29e', '#d6d3d1', '#e7e5e4'];

export const DashboardCharts = ({ monthlySales, brandSales }: DashboardChartsProps) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Increased delay to 500ms to be absolutely sure the layout is stable
    const timer = setTimeout(() => setIsReady(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  if (!isReady) {
    return (
      <div className="grid gap-6 md:grid-cols-7 min-h-[500px]">
        <FlashlightCard className="col-span-4 h-[500px] bg-stone-50/20 animate-pulse border-stone-100" />
        <FlashlightCard className="col-span-3 h-[500px] bg-stone-50/20 animate-pulse border-stone-100" />
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-7">
      {/* CHART 1: LINE CHART */}
      <FlashlightCard className="col-span-4 flex flex-col h-[500px]">
        <div className="mb-6 flex-none">
          <h3 className="text-lg font-display font-medium tracking-tight text-stone-900">Evolução de Faturamento</h3>
          <p className="text-[10px] font-mono uppercase tracking-widest text-stone-400">Histórico mensal consolidado</p>
        </div>
        <div className="flex-1 w-full min-h-0 overflow-hidden">
          <ResponsiveContainer width="100%" height="100%" minHeight={300}>
            <LineChart data={monthlySales} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
              <XAxis 
                dataKey="ANO_MES" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#78716c', fontFamily: 'var(--font-mono)' }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#78716c', fontFamily: 'var(--font-mono)' }}
                tickFormatter={(val) => `R$${val/1000}k`}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: '1px solid #e7e5e4', backgroundColor: 'rgba(255,255,255,0.95)', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                labelStyle={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#78716c', marginBottom: '4px' }}
                itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                formatter={(val: number) => [formatCurrency(val), 'Vendas']}
              />
              <Line 
                type="monotone" 
                dataKey="sales" 
                stroke="#1c1917" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#1c1917', strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 6, strokeWidth: 0 }} 
                animationDuration={1000}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </FlashlightCard>

      {/* CHART 2: BAR CHART */}
      <FlashlightCard className="col-span-3 flex flex-col h-[500px]">
        <div className="mb-6 flex-none">
          <h3 className="text-lg font-display font-medium tracking-tight text-stone-900">Performance por Marca</h3>
          <p className="text-[10px] font-mono uppercase tracking-widest text-stone-400">Distribuição financeira (Top 5)</p>
        </div>
        <div className="flex-1 w-full min-h-0 overflow-hidden">
          <ResponsiveContainer width="100%" height="100%" minHeight={300}>
            <BarChart data={brandSales} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(0,0,0,0.05)" />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="NOMMAR" 
                type="category" 
                axisLine={false} 
                tickLine={false} 
                width={100}
                tick={{ fontSize: 10, fill: '#1c1917', fontFamily: 'var(--font-display)', fontWeight: 500 }}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                formatter={(val: number) => [formatCurrency(val), 'Faturamento']}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e7e5e4', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="sales" radius={[0, 4, 4, 0]} barSize={24} animationDuration={1200}>
                {brandSales.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </FlashlightCard>
    </div>
  );
};
