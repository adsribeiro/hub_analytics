'use client';

import React, { useEffect, useState, useRef } from 'react';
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
import { useTheme } from 'next-themes';

interface SalesData {
  ANO_MES: string;
  sales: number;
  NOMMAR?: string;
}

interface DashboardChartsProps {
  monthlySales: SalesData[];
  brandSales: SalesData[];
}

const LIGHT_COLORS = ['#1c1917', '#78716c', '#a8a29e', '#d6d3d1', '#e7e5e4'];
const DARK_COLORS = ['#fafaf9', '#a8a29e', '#78716c', '#44403c', '#292524'];

export const DashboardCharts = ({ monthlySales, brandSales }: DashboardChartsProps) => {
  const [isReady, setIsReady] = useState(false);
  const { theme } = useTheme();
  const COLORS = theme === 'dark' ? DARK_COLORS : LIGHT_COLORS;

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  if (!isReady) {
    return (
      <div className="grid gap-6 md:grid-cols-7 h-[500px]">
        <div className="col-span-4 h-full bg-stone-100/50 dark:bg-stone-900/50 animate-pulse rounded-xl border border-stone-200 dark:border-stone-800" />
        <div className="col-span-3 h-full bg-stone-100/50 dark:bg-stone-900/50 animate-pulse rounded-xl border border-stone-200 dark:border-stone-800" />
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-7">
      <FlashlightCard className="col-span-4 flex flex-col h-[500px]">
        <div className="mb-6 flex-none">
          <h3 className="text-lg font-display font-medium tracking-tight text-foreground">Evolução de Faturamento</h3>
          <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Histórico mensal consolidado</p>
        </div>
        <div className="flex-1 w-full min-h-[300px] overflow-hidden">
          <ResponsiveContainer width="99%" aspect={1.8}>
            <LineChart data={monthlySales} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} />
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
                contentStyle={{ 
                  borderRadius: '8px', 
                  border: theme === 'dark' ? '1px solid #44403c' : '1px solid #e7e5e4', 
                  backgroundColor: theme === 'dark' ? 'rgba(28,25,23,0.95)' : 'rgba(255,255,255,0.95)', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                }}
                labelStyle={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#78716c', marginBottom: '4px' }}
                itemStyle={{ fontSize: '12px', fontWeight: 'bold', color: theme === 'dark' ? '#fafaf9' : '#1c1917' }}
                formatter={(val: any) => [formatCurrency(Number(val || 0)), 'Vendas']}
              />
              <Line 
                type="monotone" 
                dataKey="sales" 
                stroke={theme === 'dark' ? '#fafaf9' : '#1c1917'} 
                strokeWidth={3} 
                dot={{ r: 4, fill: theme === 'dark' ? '#fafaf9' : '#1c1917', strokeWidth: 2, stroke: theme === 'dark' ? '#1c1917' : '#fff' }} 
                activeDot={{ r: 6, strokeWidth: 0 }} 
                animationDuration={1000}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </FlashlightCard>

      <FlashlightCard className="col-span-3 flex flex-col h-[500px]">
        <div className="mb-6 flex-none">
          <h3 className="text-lg font-display font-medium tracking-tight text-foreground">Performance por Marca</h3>
          <p className="text-[10px] font-mono uppercase tracking-widest text-stone-400">Distribuição financeira (Top 5)</p>
        </div>
        <div className="flex-1 w-full min-h-[300px] overflow-hidden">
          <ResponsiveContainer width="99%" aspect={1.2}>
            <BarChart data={brandSales} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="NOMMAR" 
                type="category" 
                axisLine={false} 
                tickLine={false} 
                width={100}
                tick={{ fontSize: 10, fill: theme === 'dark' ? '#fafaf9' : '#1c1917', fontFamily: 'var(--font-display)', fontWeight: 500 }}
              />
              <Tooltip 
                cursor={{ fill: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)' }}
                formatter={(val: any) => [formatCurrency(Number(val || 0)), 'Faturamento']}
                contentStyle={{ 
                  borderRadius: '8px', 
                  border: theme === 'dark' ? '1px solid #44403c' : '1px solid #e7e5e4', 
                  backgroundColor: theme === 'dark' ? 'rgba(28,25,23,0.95)' : 'rgba(255,255,255,0.95)',
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
                }}
                itemStyle={{ fontSize: '12px', fontWeight: 'bold', color: theme === 'dark' ? '#fafaf9' : '#1c1917' }}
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
