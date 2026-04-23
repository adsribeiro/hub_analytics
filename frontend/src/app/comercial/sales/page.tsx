import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { serverApi } from '@/lib/api-server';
import { FlashlightCard } from '@/components/dashboard/FlashlightCard';
import { SalesHeatmap } from '@/components/dashboard/SalesHeatmap';
import { Loader2, ShoppingBag, Receipt, BarChart3, Users, Search, Clock, CalendarDays } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface SaleRecord {
  NUMNFV: number;
  DATEMI: string;
  NOMCLI: string;
  VLRLIQ_NET: number;
  QTDFAT_NET: number;
  NOMMAR: string;
  SIGUFS: string;
}

interface SalesSummary {
  total_sales: number;
  total_orders: number;
  avg_ticket: number;
  total_items: number;
}

interface DailyData {
  weekday: number;
  sales: number;
}

interface DetailedSalesResponse {
  summary: SalesSummary;
  daily_sales: DailyData[];
  records: SaleRecord[];
}

async function getDetailedSales(searchParams: { [key: string]: string | string[] | undefined }) {
  const api = await serverApi();
  const query = new URLSearchParams();
  Object.entries(searchParams).forEach(([key, value]) => {
    if (value && value !== 'all') query.append(key, value as string);
  });

  try {
    const response = await api.get<DetailedSalesResponse>(`analytics/detailed-sales?limit=100${query.toString() ? '&' + query.toString() : ''}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    console.error('Error fetching sales data:', error);
    if (error.response?.status === 401) {
      return { success: false, status: 401 };
    }
    return { success: false, status: error.response?.status || 500 };
  }
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function SalesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const result = await getDetailedSales(params);

  if (!result || !result.success || !result.data) {
    if (result?.status === 401) {
      redirect('/login');
    }
    return <div>Erro ao carregar os dados. Por favor, tente novamente.</div>;
  }

  const { data } = result;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700 slide-in-from-bottom-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <div className="px-2 py-0.5 bg-primary text-primary-foreground text-[9px] font-mono uppercase tracking-tighter rounded">OPERATIONAL</div>
             <span className="text-[10px] font-mono uppercase text-muted-foreground tracking-widest">Analytics / Sales Console</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-foreground">
            Monitor de <span className="text-muted-foreground font-light italic">Vendas</span>
          </h1>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* OPERATIONAL KPIs */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-border bg-card backdrop-blur-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-mono uppercase tracking-widest text-muted-foreground">Eficiência de Faturamento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <span className="text-[10px] font-mono uppercase text-muted-foreground block mb-1">Volume Total</span>
                <div className="text-3xl font-display font-bold text-foreground">{formatCurrency(data.summary.total_sales)}</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-muted-foreground block mb-1">Ticket Médio</span>
                  <div className="text-lg font-display font-bold text-foreground opacity-80">{formatCurrency(data.summary.avg_ticket)}</div>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-muted-foreground block mb-1">Itens/Venda</span>
                  <div className="text-lg font-display font-bold text-foreground opacity-80">{Math.round(data.summary.total_items / Math.max(data.summary.total_orders, 1))}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground border-none overflow-hidden relative shadow-xl shadow-black/10">
             <div className="p-6">
                <Clock className="opacity-20 absolute -bottom-4 -right-4 size-24 rotate-12" />
                <h4 className="text-xs font-mono uppercase tracking-widest opacity-70 mb-4">Análise Operacional</h4>
                <p className="text-sm leading-relaxed opacity-90">
                  O sistema identificou <span className="font-bold">{data.summary.total_orders} pedidos</span> processados no período selecionado. 
                </p>
             </div>
          </Card>
        </div>

        {/* DAILY CONCENTRATION HEATMAP */}
        <div className="lg:col-span-8">
          <Card className="border-border bg-card backdrop-blur-md h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg font-display font-bold text-foreground">Concentração Diária</CardTitle>
                <CardDescription className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Faturamento acumulado por dia da semana</CardDescription>
              </div>
              <CalendarDays className="text-muted-foreground opacity-50" size={24} />
            </CardHeader>
            <CardContent className="h-[300px]">
              <SalesHeatmap data={data.daily_sales} />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* MAIN TABLE */}
      <Card className="border-border shadow-xl shadow-black/[0.02] bg-card overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border bg-muted/20 px-8">
          <div>
            <CardTitle className="text-xl font-display font-bold text-foreground">Listagem de Notas Fiscais</CardTitle>
            <CardDescription className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Dados detalhados das transações operacionais</CardDescription>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-lg">
            <Search size={14} className="text-muted-foreground" />
            <span className="text-[9px] font-mono text-muted-foreground uppercase font-bold">{data.records.length} Registros</span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow className="hover:bg-transparent border-border">
                  <TableHead className="font-mono text-[10px] uppercase tracking-widest py-5 pl-8 text-muted-foreground">Nota</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase tracking-widest py-5 text-muted-foreground">Emissão</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase tracking-widest py-5 text-muted-foreground">Cliente</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase tracking-widest py-5 text-muted-foreground">Marca</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase tracking-widest py-5 text-right pr-8 text-muted-foreground">Valor Líquido</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.records.map((sale, i) => (
                  <TableRow key={i} className="hover:bg-muted/50 border-border transition-colors group">
                    <TableCell className="pl-8">
                      <span className="font-mono text-xs font-bold text-foreground py-1 px-2 bg-muted rounded group-hover:bg-background transition-colors">#{sale.NUMNFV}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-xs text-muted-foreground font-mono italic">{new Date(sale.DATEMI).toLocaleDateString('pt-BR')}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-foreground uppercase truncate max-w-[300px]">{sale.NOMCLI}</span>
                        <span className="text-[9px] font-mono text-muted-foreground uppercase">{sale.SIGUFS} • Cliente Recorrente</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[9px] uppercase font-mono border-border text-muted-foreground bg-background">
                        {sale.NOMMAR}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <div className="flex flex-col items-end">
                        <span className="font-display font-bold text-foreground text-sm">{formatCurrency(sale.VLRLIQ_NET)}</span>
                        {sale.VLRLIQ_NET > data.summary.avg_ticket * 2 && (
                          <span className="text-[8px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-tighter bg-amber-50 dark:bg-amber-950/30 px-1 rounded">High Ticket</span>
                        )}
                      </div>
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
