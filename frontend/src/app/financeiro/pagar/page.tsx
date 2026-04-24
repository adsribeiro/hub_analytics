'use client';

import React, { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { FlashlightCard } from '@/components/dashboard/FlashlightCard';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const mockPagar = [
  { id: 1, credor: 'AWS Cloud Services', valor: 15400.50, vencimento: '20/04/2026', status: 'Pendente' },
  { id: 2, credor: 'Imobiliária Central', valor: 45000.00, vencimento: '25/04/2026', status: 'Pendente' },
  { id: 3, credor: 'Google Workspace', valor: 2300.20, vencimento: '15/04/2026', status: 'Pago' },
  { id: 4, credor: 'Vivo Empresas', valor: 850.00, vencimento: '10/04/2026', status: 'Pago' },
];

export default function PagarPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-700 slide-in-from-bottom-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
           <div className="flex items-center gap-2 mb-2">
             <Badge className="bg-red-600 text-white border-none text-[9px] font-mono uppercase tracking-tighter rounded">Contas a Pagar</Badge>
             <span className="text-[10px] font-mono uppercase text-stone-400 tracking-widest">Financeiro / Operacional</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-stone-900 dark:text-stone-100">
             Gestão de <span className="text-stone-300 dark:text-stone-600 font-light italic">Saídas</span>
           </h1>
        </div>
      </div>

      <FlashlightCard>
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Credor</TableHead>
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Valor</TableHead>
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Vencimento</TableHead>
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockPagar.map((item) => (
              <TableRow key={item.id} className="border-border/40 hover:bg-stone-500/5 transition-colors group">
                <TableCell className="font-medium text-xs uppercase tracking-tight">{item.credor}</TableCell>
                <TableCell className="font-mono text-xs">R$ {item.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{item.vencimento}</TableCell>
                <TableCell>
                  <Badge variant={item.status === 'Pago' ? 'secondary' : 'outline'} className="text-[8px] uppercase px-1.5 py-0">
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
