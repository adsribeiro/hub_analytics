'use client';

import React from 'react';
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
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <div className="grid gap-6 md:grid-cols-7">
      <FlashlightCard className="col-span-4">
        <div className="mb-8">
          <h3 className="text-lg font-display font-medium tracking-tight">Evolução de Faturamento</h3>
          <p className="text-[10px] font-mono uppercase tracking-widest text-stone-400">Histórico mensal consolidado</p>
        </div>
        <div className="h-[350px] w-full min-h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlySales}>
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
                contentStyle={{ borderRadius: '4px', border: '1px solid #d6d3d1', backgroundColor: 'rgba(255,255,255,0.9)' }}
                labelStyle={{ fontFamily: 'var(--font-mono)', fontSize: '10px' }}
              />
              <Line 
                type="monotone" 
                dataKey="sales" 
                stroke="#1c1917" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#1c1917', strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 6 }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </FlashlightCard>

      <FlashlightCard className="col-span-3">
        <div className="mb-8">
          <h3 className="text-lg font-display font-medium tracking-tight">Performance por Marca</h3>
          <p className="text-[10px] font-mono uppercase tracking-widest text-stone-400">Distribuição financeira (Top 5)</p>
        </div>
        <div className="h-[350px] w-full min-h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={brandSales} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(0,0,0,0.05)" />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="NOMMAR" 
                type="category" 
                axisLine={false} 
                tickLine={false} 
                width={100}
                tick={{ fontSize: 10, fill: '#1c1917', fontFamily: 'var(--font-display)' }}
              />
              <Tooltip 
                formatter={(val: number) => formatCurrency(val)}
                contentStyle={{ borderRadius: '4px', border: '1px solid #d6d3d1' }}
              />
              <Bar dataKey="sales" radius={[0, 4, 4, 0]} barSize={32}>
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
