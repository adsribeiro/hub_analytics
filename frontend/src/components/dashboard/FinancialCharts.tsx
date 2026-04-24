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
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { FlashlightCard } from './FlashlightCard';
import { useTheme } from 'next-themes';

interface FinancialChartsProps {
  cashFlow: any[];
  expenses: any[];
}

const LIGHT_COLORS = ['#1c1917', '#78716c', '#a8a29e', '#d6d3d1', '#e7e5e4'];
const DARK_COLORS = ['#fafaf9', '#a8a29e', '#78716c', '#44403c', '#292524'];

export const FinancialCharts = ({ cashFlow, expenses }: FinancialChartsProps) => {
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
      {/* CASH FLOW EVOLUTION */}
      <FlashlightCard className="col-span-4 flex flex-col h-[500px]">
        <div className="mb-6 flex-none">
          <h3 className="text-lg font-display font-medium tracking-tight text-foreground">Fluxo de Caixa</h3>
          <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Evolução mensal de receitas e despesas</p>
        </div>
        <div className="flex-1 w-full min-h-[300px] overflow-hidden">
          <ResponsiveContainer width="99%" aspect={1.8}>
            <BarChart data={cashFlow} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} />
              <XAxis 
                dataKey="month" 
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
                cursor={{ fill: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)' }}
                contentStyle={{ 
                  borderRadius: '8px', 
                  border: theme === 'dark' ? '1px solid #44403c' : '1px solid #e7e5e4', 
                  backgroundColor: theme === 'dark' ? 'rgba(28,25,23,0.95)' : 'rgba(255,255,255,0.95)', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                }}
                labelStyle={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#78716c', marginBottom: '4px' }}
                itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                formatter={(val: any) => formatCurrency(Number(val || 0))}
              />
              <Bar dataKey="revenues" name="Receita" fill={theme === 'dark' ? '#fafaf9' : '#1c1917'} radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Despesa" fill="#ef4444" radius={[4, 4, 0, 0]} fillOpacity={0.6} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </FlashlightCard>

      {/* EXPENSE DISTRIBUTION */}
      <FlashlightCard className="col-span-3 flex flex-col h-[500px]">
        <div className="mb-6 flex-none">
          <h3 className="text-lg font-display font-medium tracking-tight text-foreground">Distribuição de Despesas</h3>
          <p className="text-[10px] font-mono uppercase tracking-widest text-stone-400">Composição por categoria de custo</p>
        </div>
        <div className="flex-1 w-full flex items-center justify-center min-h-[300px] overflow-hidden">
          <ResponsiveContainer width="99%" aspect={1.2}>
            <PieChart>
              <Pie
                data={expenses}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                nameKey="category"
                animationDuration={1500}
              >
                {expenses.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(val: any) => formatCurrency(Number(val || 0))}
                contentStyle={{ 
                  borderRadius: '8px', 
                  border: theme === 'dark' ? '1px solid #44403c' : '1px solid #e7e5e4', 
                  backgroundColor: theme === 'dark' ? 'rgba(28,25,23,0.95)' : 'rgba(255,255,255,0.95)',
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4">
          {expenses.map((entry, index) => (
            <div key={entry.category} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
              <span className="text-[10px] font-mono uppercase text-muted-foreground truncate">{entry.category}</span>
            </div>
          ))}
        </div>
      </FlashlightCard>
    </div>
  );
};
