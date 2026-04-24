'use client';

import React, { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { FlashlightCard } from '@/components/dashboard/FlashlightCard';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const mockInadimplencia = [
  { id: 1, cliente: 'Comércio de Bebidas J&J', valor: 5400.00, atraso: '45 dias', risco: 'Alto' },
  { id: 2, cliente: 'Mercado do Bairro Eireli', valor: 1200.00, atraso: '15 dias', risco: 'Médio' },
  { id: 3, cliente: 'Restaurante Sabor & Arte', valor: 3500.00, atraso: '60 dias', risco: 'Crítico' },
  { id: 4, cliente: 'Hotel Fazenda Paraíso', valor: 950.00, atraso: '10 dias', risco: 'Baixo' },
];

export default function InadimplenciaPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-700 slide-in-from-bottom-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
           <div className="flex items-center gap-2 mb-2">
             <Badge className="bg-amber-600 text-white border-none text-[9px] font-mono uppercase tracking-tighter rounded">Inadimplência</Badge>
             <span className="text-[10px] font-mono uppercase text-stone-400 tracking-widest">Financeiro / Crédito e Risco</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-stone-900 dark:text-stone-100">
             Análise de <span className="text-stone-300 dark:text-stone-600 font-light italic">Risco</span>
           </h1>
        </div>
      </div>

      <FlashlightCard>
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Cliente</TableHead>
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Valor em Aberto</TableHead>
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Dias de Atraso</TableHead>
              <TableHead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground text-right">Risco</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockInadimplencia.map((item) => (
              <TableRow key={item.id} className="border-border/40 hover:bg-stone-500/5 transition-colors group">
                <TableCell className="font-medium text-xs uppercase tracking-tight">{item.cliente}</TableCell>
                <TableCell className="font-mono text-xs">R$ {item.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{item.atraso}</TableCell>
                <TableCell className="text-right">
                  <Badge 
                    variant="outline"
                    className={cn(
                      "text-[8px] uppercase px-1.5 py-0 border-none",
                      item.risco === 'Crítico' && "bg-red-500/10 text-red-600",
                      item.risco === 'Alto' && "bg-orange-500/10 text-orange-600",
                      item.risco === 'Médio' && "bg-amber-500/10 text-amber-600",
                      item.risco === 'Baixo' && "bg-blue-500/10 text-blue-600"
                    )}
                  >
                    {item.risco}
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

import { cn } from '@/lib/utils';
