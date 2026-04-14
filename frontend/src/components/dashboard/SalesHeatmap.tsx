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
  Cell
} from 'recharts';
import { useTheme } from 'next-themes';

interface DailyData {
  weekday: number;
  sales: number;
}

interface SalesHeatmapProps {
  data: DailyData[];
}

const WEEKDAYS = [
  'Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'
];

export const SalesHeatmap = ({ data }: SalesHeatmapProps) => {
  const { theme } = useTheme();
  
  const chartData = [1, 2, 3, 4, 5, 6, 7].map(d => {
    const found = data.find(item => item.weekday === d);
    return {
      name: WEEKDAYS[d % 7],
      sales: found ? found.sales : 0,
      fullDay: d === 1 ? 'Segunda-feira' : d === 2 ? 'Terça-feira' : d === 3 ? 'Quarta-feira' : d === 4 ? 'Quinta-feira' : d === 5 ? 'Sexta-feira' : d === 6 ? 'Sábado' : 'Domingo'
    };
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="w-full h-full min-h-[300px] overflow-hidden">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: '#78716c', fontFamily: 'var(--font-mono)' }}
          />
          <YAxis hide />
          <Tooltip 
            cursor={{ fill: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)' }}
            contentStyle={{ 
              borderRadius: '8px', 
              border: theme === 'dark' ? '1px solid #44403c' : '1px solid #e7e5e4', 
              backgroundColor: theme === 'dark' ? 'rgba(28,25,23,0.95)' : 'rgba(255,255,255,0.95)',
              boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
            }}
            labelStyle={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#78716c' }}
            itemStyle={{ fontSize: '12px', fontWeight: 'bold', color: theme === 'dark' ? '#fafaf9' : '#1c1917' }}
            formatter={(value: any) => [formatCurrency(Number(value || 0)), 'Faturamento']}
          />
          <Bar dataKey="sales" radius={[4, 4, 0, 0]} barSize={40}>
            {chartData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.sales > 0 ? (theme === 'dark' ? '#fafaf9' : '#1c1917') : (theme === 'dark' ? '#292524' : '#e7e5e4')} 
                fillOpacity={0.1 + (entry.sales / Math.max(...chartData.map(d => d.sales)) * 0.9)}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
