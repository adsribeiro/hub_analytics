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
import { Loader2, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface SaleRecord {
  NUMNFV: number;
  DATEMI: string;
  NOMCLI: string;
  VLRLIQ_NET: number;
  QTDFAT_NET: number;
  NOMMAR: string;
}

export default function SalesPage() {
  const [sales, setSales] = useState<SaleRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchSales = async () => {
      try {
        const response = await api.get<SaleRecord[]>('/datasets/preview?n_rows=50');
        setSales(response.data);
      } catch (error) {
        console.error('Error fetching sales:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSales();
  }, []);

  const filteredSales = sales.filter(sale => 
    sale.NOMCLI.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.NUMNFV.toString().includes(searchTerm)
  );

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Vendas Realizadas</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Listagem de Notas Fiscais</CardTitle>
          <CardDescription>Ultimas 50 transações registradas no sistema</CardDescription>
          <div className="relative mt-4 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <Input
              placeholder="Buscar por cliente ou nota..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative w-full overflow-auto">
            <table className="w-full caption-bottom text-sm">
              <thead className="[&_tr]:border-b">
                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Nota</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Data</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Cliente</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Marca</th>
                  <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Qtd</th>
                  <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Valor Líquido</th>
                </tr>
              </thead>
              <tbody className="[&_tr:last-child]:border-0">
                {filteredSales.map((sale, index) => (
                  <tr key={index} className="border-b transition-colors hover:bg-muted/50">
                    <td className="p-4 align-middle font-medium">{sale.NUMNFV}</td>
                    <td className="p-4 align-middle">{new Date(sale.DATEMI).toLocaleDateString('pt-BR')}</td>
                    <td className="p-4 align-middle">{sale.NOMCLI}</td>
                    <td className="p-4 align-middle">{sale.NOMMAR}</td>
                    <td className="p-4 align-middle text-right">{sale.QTDFAT_NET}</td>
                    <td className="p-4 align-middle text-right">{formatCurrency(sale.VLRLIQ_NET)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
