import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { serverApi } from '@/lib/api-server';
import { FlashlightCard } from '@/components/dashboard/FlashlightCard';
import { ProductCharts } from '@/components/dashboard/ProductCharts';
import { Loader2, Package, TrendingUp, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface ProductData {
  CODPRO: number;
  CPLIPV: string;
  sales: number;
  NOMMAR: string;
}

async function getProductsData(searchParams: { [key: string]: string | string[] | undefined }) {
  const api = await serverApi();
  const query = new URLSearchParams();
  Object.entries(searchParams).forEach(([key, value]) => {
    if (value && value !== 'all') query.append(key, value as string);
  });

  try {
    const response = await api.get<ProductData[]>(`analytics/sales-by-brand?limit=10${query.toString() ? '&' + query.toString() : ''}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    console.error('Error fetching products data:', error);
    if (error.response?.status === 401) {
      return { success: false, status: 401 };
    }
    return { success: false, status: error.response?.status || 500 };
  }
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const result = await getProductsData(params);

  if (!result || !result.success || !result.data) {
    if (result?.status === 401) {
      redirect('/login');
    }
    return <div>Erro ao carregar os dados. Por favor, tente novamente.</div>;
  }

  const { data: products } = result;


  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-2">
      <div>
        <span className="text-xs font-mono uppercase text-stone-400 block mb-2 tracking-widest">Inventory / Analytics</span>
        <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tighter text-foreground">
          Product <span className="text-muted-foreground">Intelligence</span>
        </h1>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <FlashlightCard className="px-5 py-6">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Marcas Ativas</span>
            <div className="p-2 bg-muted rounded-lg text-foreground"><Target size={16} /></div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-display font-bold text-foreground">{products.length}</div>
            <div className="text-[9px] font-mono text-muted-foreground mt-1 uppercase tracking-tighter">No portfólio atual</div>
          </div>
        </FlashlightCard>

        <FlashlightCard className="px-5 py-6">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Top Performer</span>
            <div className="p-2 bg-muted rounded-lg text-foreground"><TrendingUp size={16} /></div>
          </div>
          <div className="mt-4">
            <div className="text-lg font-display font-bold text-foreground truncate uppercase">{products[0]?.NOMMAR || '---'}</div>
            <div className="text-[9px] font-mono text-green-600 mt-1 uppercase tracking-tighter">Líder de mercado</div>
          </div>
        </FlashlightCard>
      </div>

      <div className="grid gap-6">
        <Card className="border-border shadow-sm overflow-hidden bg-card backdrop-blur-md">
          <CardHeader className="border-b border-border bg-muted/20">
            <CardTitle className="text-xl font-display font-bold text-foreground">Performance de Portfólio</CardTitle>
            <CardDescription className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Ranking das 10 marcas com maior volume financeiro</CardDescription>
          </CardHeader>
          <CardContent className="h-[450px] p-6 relative">
            <Suspense fallback={<div className="w-full h-full bg-muted/50 animate-pulse rounded-xl" />}>
              <ProductCharts products={products} />
            </Suspense>
          </CardContent>
        </Card>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((product, index) => (
            <Card key={index} className="border-border shadow-sm hover:shadow-md transition-shadow bg-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground">{product.NOMMAR}</CardTitle>
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-foreground">
                  <Package size={14} />
                </div>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="text-2xl font-display font-bold tracking-tight text-foreground">{formatCurrency(product.sales)}</div>
                <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-tighter mt-1">Volume total faturado</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
