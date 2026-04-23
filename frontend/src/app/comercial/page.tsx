import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { serverApi } from '@/lib/api-server';
import { KpiGrid } from '@/components/dashboard/KpiGrid';
import { DashboardCharts } from '@/components/dashboard/DashboardCharts';
import { Loader2, Sparkles, AlertCircle, Info, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Insight {
  type: 'success' | 'warning' | 'info';
  text: string;
}

interface OverviewData {
  sales: { value: number; delta: number };
  orders: { value: number; delta: number };
  clients: { value: number; delta: number };
  avg_ticket: { value: number; delta: number };
  period: string;
  insights: Insight[];
}

interface SalesData {
  ANO_MES: string;
  sales: number;
  NOMMAR?: string;
}

async function getDashboardData(searchParams: { [key: string]: string | string[] | undefined }) {
  const api = await serverApi();
  const query = new URLSearchParams();
  Object.entries(searchParams).forEach(([key, value]) => {
    if (value && value !== 'all') {
      query.append(key, value as string);
    }
  });

  const queryString = query.toString() ? `?${query.toString()}` : '';

  try {
    const [ovRes, monthRes, brandRes] = await Promise.all([
      api.get<OverviewData>(`analytics/overview${queryString}`),
      api.get<SalesData[]>(`analytics/sales-by-month${queryString}`),
      api.get<SalesData[]>(`analytics/sales-by-brand${queryString}`)
    ]);

    return {
      success: true,
      data: {
        overview: ovRes.data,
        monthlySales: monthRes.data,
        brandSales: brandRes.data
      }
    };
  } catch (error: any) {
    console.error('Error fetching dashboard data:', error);
    if (error.response?.status === 401) {
      return { success: false, status: 401 };
    }
    return { success: false, status: error.response?.status || 500 };
  }
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const result = await getDashboardData(params);

  if (!result || !result.success || !result.data) {
    if (result?.status === 401) {
      redirect('/login');
    }
    return <div>Erro ao carregar os dados. Por favor, tente novamente.</div>;
  }

  const { data } = result;

  return (
    <div className="space-y-10 animate-in fade-in duration-700 slide-in-from-bottom-2">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
           <div className="flex items-center gap-2 mb-2">
             <div className="px-2 py-0.5 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-[9px] font-mono uppercase tracking-tighter rounded">PRO VERSION</div>
             <span className="text-[10px] font-mono uppercase text-stone-400 tracking-widest">Command Center / {data.overview.period}</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-stone-900 dark:text-stone-100">
             Performance <span className="text-stone-300 dark:text-stone-600 font-light italic">Insights</span>
           </h1>
        </div>
      </div>

      {/* AI INSIGHTS BAR */}
      {data.overview.insights.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.overview.insights.map((insight, i) => (
            <div 
              key={i} 
              className={cn(
                "flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md transition-all hover:shadow-lg",
                // LIGHT MODE
                insight.type === 'success' && "bg-green-50/50 border-green-100 text-green-900",
                insight.type === 'warning' && "bg-amber-50/50 border-amber-100 text-amber-900",
                insight.type === 'info' && "bg-stone-50/50 border-stone-200 text-stone-900",
                // DARK MODE
                "dark:bg-stone-900/40",
                insight.type === 'success' && "dark:border-green-900/50 dark:text-green-100",
                insight.type === 'warning' && "dark:border-amber-900/50 dark:text-amber-100",
                insight.type === 'info' && "dark:border-stone-800 dark:text-stone-100"
              )}
            >
              <div className="mt-0.5">
                {insight.type === 'success' && <CheckCircle2 size={16} className="text-green-600 dark:text-green-400" />}
                {insight.type === 'warning' && <AlertCircle size={16} className="text-amber-600 dark:text-amber-400" />}
                {insight.type === 'info' && <Sparkles size={16} className="text-stone-600 dark:text-stone-400" />}
              </div>
              <p className="text-xs font-medium leading-relaxed uppercase tracking-tight">
                {insight.text}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* HERO KPIs */}
      <Suspense fallback={<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 h-[120px] animate-pulse bg-stone-100 dark:bg-stone-900 rounded-xl" />}>
        <KpiGrid data={data.overview} />
      </Suspense>

      {/* ANALYTICS SECTION */}
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-stone-400 font-bold">Distribuição Analítica</h2>
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
        </div>
        
        <Suspense fallback={<div className="flex justify-center p-12"><Loader2 className="animate-spin text-stone-400" /></div>}>
          <DashboardCharts monthlySales={data.monthlySales} brandSales={data.brandSales} />
        </Suspense>
      </div>
    </div>
  );
}
