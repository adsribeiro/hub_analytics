'use client';

import React, { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Loader2, Package } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface ProductData {
  CODPRO: number;
  CPLIPV: string;
  sales: number;
  NOMMAR: string;
}

const COLORS = ['#1c1917', '#78716c', '#a8a29e', '#d6d3d1', '#e7e5e4'];

export default function ProductsPage() {
  const [products, setProducts] = useState<ProductData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get<ProductData[]>('/analytics/sales-by-brand?limit=10');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setIsLoading(false);
        // Delay to ensure the DOM is ready for Recharts
        setTimeout(() => setIsReady(true), 500);
      }
    };
    fetchProducts();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-stone-900" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
         <div>
           <span className="text-xs font-mono uppercase text-stone-400 block mb-2 tracking-widest">Analytics / Products</span>
           <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tighter text-stone-900">
             Products <span className="text-stone-400">&</span> Brands
           </h1>
        </div>
      </div>

      <div className="grid gap-6">
        <Card className="border-stone-200 shadow-sm overflow-hidden bg-white/50 backdrop-blur-md">
          <CardHeader className="border-b border-stone-100 bg-stone-50/30">
            <CardTitle className="text-xl font-display font-bold">Performance por Marca</CardTitle>
            <CardDescription className="text-xs font-mono uppercase tracking-widest">Ranking das 10 marcas com maior volume financeiro</CardDescription>
          </CardHeader>
          <CardContent className="h-[450px] p-6 relative">
            {isReady ? (
              <ResponsiveContainer width="100%" height="100%" minHeight={300}>
                <BarChart data={products} layout="vertical" margin={{ left: 20, right: 40, top: 10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="NOMMAR" 
                    type="category" 
                    axisLine={false}
                    tickLine={false}
                    width={150}
                    tick={{ fontSize: 11, fill: '#1c1917', fontFamily: 'var(--font-display)', fontWeight: 500 }}
                  />
                  <Tooltip 
                    formatter={(value: number) => [formatCurrency(value), 'Faturamento']}
                    cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e7e5e4', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="sales" radius={[0, 4, 4, 0]} barSize={28}>
                    {products.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full bg-stone-50/20 animate-pulse rounded-md border border-stone-100" />
            )}
          </CardContent>
        </Card>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((product, index) => (
            <Card key={index} className="border-stone-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-mono uppercase tracking-widest text-stone-400">{product.NOMMAR}</CardTitle>
                <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-900">
                  <Package size={14} />
                </div>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="text-2xl font-display font-bold tracking-tight text-stone-900">{formatCurrency(product.sales)}</div>
                <p className="text-[10px] font-mono text-stone-400 uppercase tracking-tighter mt-1">Volume total faturado</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
