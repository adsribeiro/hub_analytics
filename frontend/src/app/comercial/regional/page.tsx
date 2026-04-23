import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { serverApi } from '@/lib/api-server';
import { FilterBar } from '@/components/dashboard/FilterBar';
import { BrazilMap } from '@/components/dashboard/BrazilMap';
import { Loader2, Map as MapIcon, Globe, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface RegionalData {
  SIGUFS: string;
  sales: number;
  orders: number;
}

async function getRegionalData(searchParams: { [key: string]: string | string[] | undefined }) {
  const api = await serverApi();
  const query = new URLSearchParams();
  Object.entries(searchParams).forEach(([key, value]) => {
    if (value && value !== 'all') query.append(key, value as string);
  });

  try {
    const response = await api.get<RegionalData[]>(`analytics/regional${query.toString() ? '?' + query.toString() : ''}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    console.error('Error fetching regional data:', error);
    if (error.response?.status === 401) {
      return { success: false, status: 401 };
    }
    return { success: false, status: error.response?.status || 500 };
  }
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function RegionalPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const result = await getRegionalData(params);

  if (!result || !result.success || !result.data) {
    if (result?.status === 401) {
      redirect('/login');
    }
    return <div>Erro ao carregar os dados. Por favor, tente novamente.</div>;
  }

  const { data } = result;

  // Sort by sales for the ranking table
  const sortedData = [...data].sort((a, b) => b.sales - a.sales);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase text-stone-400 block mb-2 tracking-widest">Analytics / Regional</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tighter text-stone-900">
            Análise <span className="text-stone-400">Regional</span>
          </h1>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-stone-100 rounded-full">
           <Globe size={16} className="text-stone-500" />
           <span className="text-xs font-mono font-bold text-stone-700">{data.length} Estados com Atividade</span>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* MAP SECTION */}
        <div className="lg:col-span-8">
          <Suspense key={JSON.stringify(params)} fallback={<div className="w-full h-[600px] bg-stone-100 animate-pulse rounded-xl" />}>
            <BrazilMap data={data} />
          </Suspense>
        </div>

        {/* RANKING SECTION */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-stone-200 dark:border-stone-800 shadow-sm bg-white/50 dark:bg-stone-900/50 backdrop-blur-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-mono uppercase tracking-widest text-stone-400">Ranking por UF</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sortedData.slice(0, 8).map((item, index) => (
                  <div key={item.SIGUFS} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-[10px] font-bold flex items-center justify-center">
                        {index + 1}
                      </div>
                      <span className="text-sm font-bold text-stone-900 dark:text-stone-100">{item.SIGUFS}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-mono font-medium text-stone-900 dark:text-stone-100">{formatCurrency(item.sales)}</div>
                      <div className="text-[9px] text-stone-400 uppercase tracking-tighter">{item.orders} pedidos</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-stone-900 text-white border-none overflow-hidden relative">
             <div className="p-6">
                <MapPin className="text-stone-700 absolute -bottom-4 -right-4 size-24 rotate-12" />
                <h4 className="text-xs font-mono uppercase tracking-widest text-stone-400 mb-4">Insight Regional</h4>
                <p className="text-sm leading-relaxed text-stone-300">
                  O estado de <span className="text-white font-bold">{sortedData[0]?.SIGUFS || "---"}</span> lidera o volume de faturamento no período selecionado, representando a maior fatia da operação regional.
                </p>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
