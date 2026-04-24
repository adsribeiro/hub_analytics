'use client';

import React, { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { FlashlightCard } from '@/components/dashboard/FlashlightCard';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const mockReceber = [
  { id: 1, cliente: 'Tech Solutions Ltda', valor: 25000.00, vencimento: '22/04/2026', status: 'A Receber' },
  { id: 2, cliente: 'Global Trade SA', valor: 12800.00, vencimento: '28/04/2026', status: 'A Receber' },
  { id: 3, cliente: 'Inovação Digital', valor: 8500.00, vencimento: '12/04/2026', status: 'Recebido' },
  { id: 4, cliente: 'Varejo Total', valor: 15400.00, vencimento: '05/04/2026', status: 'Atrasado' },
];

export default function ReceberPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-700 slide-in-from-bottom-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
           <div className="flex items-center gap-2 mb-2">
             <Badge className="bg-green-600 text-white border-none text-[9px] font-mono uppercase tracking-tighter rounded">Contas a Receber</Badge>
             <span className="text-[10px] font-mono uppercase text-stone-400 tracking-widest">Financeiro / Operacional</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-stone-900 dark:text-stone-100">
             Fluxo de <span className="text-stone-300 dark:text-stone-600 font-light italic">Entradas</span>
           </h1>
        </div>
      </div>

      <FlashlightCard>
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Cliente</TableHead>
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Valor</TableHead>
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Vencimento</TableHead>
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockReceber.map((item) => (
              <TableRow key={item.id} className="border-border/40 hover:bg-stone-500/5 transition-colors group">
                <TableCell className="font-medium text-xs uppercase tracking-tight">{item.cliente}</TableCell>
                <TableCell className="font-mono text-xs">R$ {item.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{item.vencimento}</TableCell>
                <TableCell>
                  <Badge 
                    variant={item.status === 'Recebido' ? 'secondary' : item.status === 'Atrasado' ? 'destructive' : 'outline'} 
                    className="text-[8px] uppercase px-1.5 py-0"
                  >
                    {item.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FlashlightCard>
    </div>
  );
}
