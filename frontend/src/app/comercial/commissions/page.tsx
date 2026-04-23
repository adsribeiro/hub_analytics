import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { serverApi } from '@/lib/api-server';
import { FilterBar } from '@/components/dashboard/FilterBar';
import { Loader2, TrendingUp, Users, DollarSign, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface CommissionData {
  NOMGER: string;
  NOMSUP: string;
  NOMREP: string;
  total_sales: number;
  orders_count: number;
  commission_value: number;
}

async function getCommissions(searchParams: { [key: string]: string | string[] | undefined }) {
  const api = await serverApi();
  const query = new URLSearchParams();
  Object.entries(searchParams).forEach(([key, value]) => {
    if (value && value !== 'all') query.append(key, value as string);
  });

  try {
    const response = await api.get<CommissionData[]>(`analytics/commissions${query.toString() ? '?' + query.toString() : ''}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    console.error('Error fetching commissions data:', error);
    if (error.response?.status === 401) {
      return { success: false, status: 401 };
    }
    return { success: false, status: error.response?.status || 500 };
  }
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CommissionsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const result = await getCommissions(params);

  if (!result || !result.success || !result.data) {
    if (result?.status === 401) {
      redirect('/login');
    }
    return <div>Erro ao carregar os dados. Por favor, tente novamente.</div>;
  }

  const data = result.data;

  const totalSales = data.reduce((acc, curr) => acc + curr.total_sales, 0);
  const totalCommission = data.reduce((acc, curr) => acc + curr.commission_value, 0);
  const totalOrders = data.reduce((acc, curr) => acc + curr.orders_count, 0);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-2">
      <div>
        <span className="text-xs font-mono uppercase text-stone-400 block mb-2 tracking-widest">Analytics / Performance</span>
        <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tighter text-foreground">
          Comissões <span className="text-muted-foreground">&</span> Resultados
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-primary text-primary-foreground border-none shadow-xl shadow-black/10 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <DollarSign size={80} />
          </div>
          <CardHeader>
            <CardTitle className="text-xs font-mono uppercase tracking-widest opacity-70">Total Faturado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-display font-bold">{formatCurrency(totalSales)}</div>
            <p className="text-[10px] font-mono opacity-50 mt-2">Volume consolidado no período</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-sm overflow-hidden relative">
          <CardHeader>
            <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Total Comissões (3%)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-display font-bold text-foreground">{formatCurrency(totalCommission)}</div>
            <p className="text-[10px] font-mono text-green-600 dark:text-green-400 mt-2">Valor a ser provisionado</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-sm overflow-hidden relative">
          <CardHeader>
            <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Eficiência</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-display font-bold text-foreground">{totalOrders}</div>
            <p className="text-[10px] font-mono text-muted-foreground mt-2">Pedidos convertidos</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border shadow-sm bg-card backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-xl font-display font-bold text-foreground">Detalhamento por Hierarquia</CardTitle>
          <CardDescription className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Performance de Gerentes, Supervisores e Representantes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-border overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow className="hover:bg-transparent border-border">
                  <TableHead className="font-mono text-[10px] uppercase tracking-widest py-4 text-muted-foreground">Gerente / Supervisor</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase tracking-widest py-4 text-muted-foreground">Representante</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase tracking-widest py-4 text-right text-muted-foreground">Vendas</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase tracking-widest py-4 text-right text-muted-foreground">Comissão</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((row, i) => (
                  <TableRow key={i} className="hover:bg-muted/50 border-border transition-colors">
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-semibold text-foreground text-sm uppercase">{row.NOMGER}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">{row.NOMSUP}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-foreground/80 text-xs font-medium uppercase">{row.NOMREP}</span>
                    </TableCell>
                    <TableCell className="text-right font-mono text-xs text-foreground">
                      {formatCurrency(row.total_sales)}
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="px-2 py-1 bg-green-500/10 text-green-600 dark:text-green-400 rounded-sm font-mono text-[11px] font-bold">
                        {formatCurrency(row.commission_value)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
