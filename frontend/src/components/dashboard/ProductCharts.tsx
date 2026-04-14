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
  Cell
} from 'recharts';
import { useTheme } from 'next-themes';

interface ProductData {
  CODPRO: number;
  CPLIPV: string;
  sales: number;
  NOMMAR: string;
}

interface ProductChartsProps {
  products: ProductData[];
}

const LIGHT_COLORS = ['#1c1917', '#78716c', '#a8a29e', '#d6d3d1', '#e7e5e4'];
const DARK_COLORS = ['#fafaf9', '#a8a29e', '#78716c', '#44403c', '#292524'];

export const ProductCharts = ({ products }: ProductChartsProps) => {
  const [isReady, setIsReady] = useState(false);
  const { theme } = useTheme();
  const COLORS = theme === 'dark' ? DARK_COLORS : LIGHT_COLORS;

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  if (!isReady) {
    return <div className="w-full h-full bg-stone-50/50 dark:bg-stone-900/50 animate-pulse rounded-md" />;
  }

  return (
    <ResponsiveContainer width="100%" height="100%" minHeight={300}>
      <BarChart data={products} layout="vertical" margin={{ left: 20, right: 40, top: 10, bottom: 10 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} />
        <XAxis type="number" hide />
        <YAxis 
          dataKey="NOMMAR" 
          type="category" 
          axisLine={false}
          tickLine={false}
          width={150}
          tick={{ fontSize: 11, fill: theme === 'dark' ? '#fafaf9' : '#1c1917', fontFamily: 'var(--font-display)', fontWeight: 500 }}
        />
        <Tooltip 
          formatter={(value: any) => [formatCurrency(Number(value || 0)), 'Faturamento']}
          cursor={{ fill: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)' }}
          contentStyle={{ 
            borderRadius: '8px', 
            border: theme === 'dark' ? '1px solid #44403c' : '1px solid #e7e5e4', 
            backgroundColor: theme === 'dark' ? 'rgba(28,25,23,0.95)' : 'rgba(255,255,255,0.95)',
            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
          }}
          itemStyle={{ fontSize: '12px', fontWeight: 'bold', color: theme === 'dark' ? '#fafaf9' : '#1c1917' }}
        />
        <Bar dataKey="sales" radius={[0, 4, 4, 0]} barSize={28}>
          {products.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};
