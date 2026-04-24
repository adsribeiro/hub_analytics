'use client';

import React, { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { FlashlightCard } from '@/components/dashboard/FlashlightCard';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const mockDRE = [
  { item: 'Receita Bruta', valor: 1250400.00, percent: '100%' },
  { item: '(-) Impostos sobre Vendas', valor: -187560.00, percent: '15%' },
  { item: '(=) Receita Líquida', valor: 1062840.00, percent: '85%' },
  { item: '(-) CPV (Custo de Prod. Vendidos)', valor: -425136.00, percent: '34%' },
  { item: '(=) Lucro Bruto', valor: 637704.00, percent: '51%' },
  { item: '(-) Despesas Operacionais', valor: -227563.80, percent: '18.2%' },
  { item: '(=) EBITDA', valor: 410140.20, percent: '32.8%' },
];

export default function DREPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-700 slide-in-from-bottom-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
           <div className="flex items-center gap-2 mb-2">
             <Badge className="bg-stone-900 text-white border-none text-[9px] font-mono uppercase tracking-tighter rounded">DRE</Badge>
             <span className="text-[10px] font-mono uppercase text-stone-400 tracking-widest">Financeiro / Demonstrativo</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-stone-900 dark:text-stone-100">
             Resultado <span className="text-stone-300 dark:text-stone-600 font-light italic">Mensal</span>
           </h1>
        </div>
      </div>

      <FlashlightCard>
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Descrição</TableHead>
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground text-right">Valor</TableHead>
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground text-right">%</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockDRE.map((item, idx) => (
              <TableRow 
                key={idx} 
                className={cn(
                  "border-border/40 hover:bg-stone-500/5 transition-colors",
                  item.item.startsWith('(=)') && "bg-muted/30 font-bold"
                )}
              >
                <TableCell className="text-xs uppercase tracking-tight">{item.item}</TableCell>
                <TableCell className={cn(
                  "font-mono text-xs text-right",
                  item.valor < 0 ? "text-red-500" : "text-foreground"
                )}>
                  R$ {Math.abs(item.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="text-[10px] font-mono text-muted-foreground text-right">{item.percent}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FlashlightCard>
    </div>
  );
}

import { cn } from '@/lib/utils';
