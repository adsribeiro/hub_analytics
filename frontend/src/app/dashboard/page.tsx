import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { serverApi } from '@/lib/api-server';
import { KpiGrid } from '@/components/dashboard/KpiGrid';
import { DashboardCharts } from '@/components/dashboard/DashboardCharts';
import { Loader2 } from 'lucide-react';

interface OverviewData {
  total_sales: number;
  total_orders: number;
  unique_products: number;
  avg_ticket: number;
}

interface SalesData {
  ANO_MES: string;
  sales: number;
  NOMMAR?: string;
}

async function getDashboardData() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token');

  if (!token) {
    redirect('/login');
  }

  const api = await serverApi();

  try {
    const [ovRes, monthRes, brandRes] = await Promise.all([
      api.get<OverviewData>('/analytics/overview'),
      api.get<SalesData[]>('/analytics/sales-by-month'),
      api.get<SalesData[]>('/analytics/sales-by-brand')
    ]);

    return {
      overview: ovRes.data,
      monthlySales: monthRes.data,
      brandSales: brandRes.data
    };
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    // If unauthorized, redirect to login
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if ((error as any).response?.status === 401) {
      redirect('/login');
    }
    throw error;
  }
}

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <div className="space-y-12">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
           <span className="text-xs font-mono uppercase text-stone-400 block mb-2 tracking-widest">Dashboard / Overview</span>
           <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tighter text-stone-900">
             Sales Analytics <span className="text-stone-400">Hub</span>
           </h1>
        </div>
        <div className="flex gap-2">
           <div className="px-3 py-1 bg-white border border-stone-200 rounded-full text-[10px] font-mono uppercase tracking-widest text-stone-500">
             Database: Parquet
           </div>
           <div className="px-3 py-1 bg-white border border-stone-200 rounded-full text-[10px] font-mono uppercase tracking-widest text-stone-500">
             Engine: Polars
           </div>
        </div>
      </div>

      <Suspense fallback={<div className="flex justify-center p-12"><Loader2 className="animate-spin" /></div>}>
        <KpiGrid data={data.overview} />
      </Suspense>

      <Suspense fallback={<div className="flex justify-center p-12"><Loader2 className="animate-spin" /></div>}>
        <DashboardCharts monthlySales={data.monthlySales} brandSales={data.brandSales} />
      </Suspense>
    </div>
  );
}
