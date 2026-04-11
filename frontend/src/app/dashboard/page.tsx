import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { serverApi } from '@/lib/api-server';
import { KpiGrid } from '@/components/dashboard/KpiGrid';
import { DashboardCharts } from '@/components/dashboard/DashboardCharts';
import { FilterBar } from '@/components/dashboard/FilterBar';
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

async function getDashboardData(searchParams: { [key: string]: string | string[] | undefined }) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token');

  if (!token) {
    redirect('/login');
  }

  const api = await serverApi();

  // Construct query string for backend
  const query = new URLSearchParams();
  Object.entries(searchParams).forEach(([key, value]) => {
    if (value && value !== 'all') {
      query.append(key, value as string);
    }
  });

  const queryString = query.toString() ? `?${query.toString()}` : '';

  try {
    const [ovRes, monthRes, brandRes] = await Promise.all([
      api.get<OverviewData>(`/analytics/overview${queryString}`),
      api.get<SalesData[]>(`/analytics/sales-by-month${queryString}`),
      api.get<SalesData[]>(`/analytics/sales-by-brand${queryString}`)
    ]);

    return {
      overview: ovRes.data,
      monthlySales: monthRes.data,
      brandSales: brandRes.data
    };
  } catch (error: any) {
    console.error('Error fetching dashboard data:', error);
    if (error.response?.status === 401) {
      redirect('/login');
    }
    throw error;
  }
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const data = await getDashboardData(params);

  return (
    <div className="space-y-8">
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

      {/* FILTER BAR - New Global Filter System */}
      <FilterBar />

      <Suspense fallback={<div className="flex justify-center p-12"><Loader2 className="animate-spin" /></div>}>
        <KpiGrid data={data.overview} />
      </Suspense>

      <Suspense fallback={<div className="flex justify-center p-12"><Loader2 className="animate-spin" /></div>}>
        <DashboardCharts monthlySales={data.monthlySales} brandSales={data.brandSales} />
      </Suspense>
    </div>
  );
}
