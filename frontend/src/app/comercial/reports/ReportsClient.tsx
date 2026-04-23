'use client';

import React, { useState } from 'react';
import { api } from '@/lib/api';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { FileText, Download, BarChart2, PieChart, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ReportsClient() {
  const [isExporting, setIsExporting] = useState<string | null>(null);

  const reports = [
    {
      id: 'sales_summary',
      title: 'Resumo de Vendas Mensais',
      description: 'Relatório detalhado com agrupamento por mês e volume financeiro.',
      icon: BarChart2,
      endpoint: '/analytics/sales-by-month',
    },
    {
      id: 'brand_performance',
      title: 'Desempenho de Marcas',
      description: 'Ranking de marcas por volume de compra e participação.',
      icon: PieChart,
      endpoint: '/analytics/sales-by-brand',
    },
    {
      id: 'category_analysis',
      title: 'Análise por Categoria',
      description: 'Comparativo de vendas entre as principais categorias de produtos.',
      icon: FileText,
      endpoint: '/analytics/sales-by-category',
    },
  ];

  const exportToCSV = (data: any[], fileName: string) => {
    if (!data || data.length === 0) return;

    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(obj => 
      Object.values(obj).map(val => `"${val}"`).join(',')
    );

    const csvContent = [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${fileName}_${new Date().getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExport = async (reportId: string, endpoint: string, title: string) => {
    setIsExporting(reportId);
    try {
      const response = await api.get(endpoint);
      exportToCSV(response.data, title.toLowerCase().replace(/\s+/g, '_'));
    } catch (error) {
      console.error('Erro ao exportar relatório:', error);
      alert('Falha ao gerar o relatório. Verifique se o servidor está online.');
    } finally {
      setIsExporting(null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700 slide-in-from-bottom-2">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Relatórios Executivos</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((report) => (
          <Card key={report.id} className="flex flex-col h-full overflow-hidden">
            <CardHeader className="flex-none">
              <div className="mb-2 w-fit rounded-lg bg-stone-100 p-2 text-stone-900">
                <report.icon size={24} />
              </div>
              <CardTitle className="text-lg">{report.title}</CardTitle>
              <CardDescription className="text-xs line-clamp-2 min-h-[2.5rem]">{report.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto flex flex-col gap-2 p-6 pt-0">
              <div className="flex gap-2 w-full">
                <Button 
                  variant="outline" 
                  className="flex-1 text-xs"
                  onClick={() => handleExport(report.id, report.endpoint, report.title)}
                  disabled={isExporting !== null}
                >
                  {isExporting === report.id ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : 'Visualizar'}
                </Button>
                <Button 
                  className="w-10 h-10 p-0 shrink-0 flex items-center justify-center"
                  onClick={() => handleExport(report.id, report.endpoint, report.title)}
                  disabled={isExporting !== null}
                >
                  {isExporting === report.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download size={16} />}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Histórico de Exportações</CardTitle>
          <CardDescription>Arquivos gerados nos últimos 30 dias</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-[200px] flex-col items-center justify-center rounded-md border border-dashed border-stone-200 bg-stone-50 text-stone-500">
            <p className="text-sm">Nenhum relatório exportado recentemente.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
