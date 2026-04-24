'use client';

import React, { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { FinancialCharts } from '@/components/dashboard/FinancialCharts';
import { financialMocks } from '@/lib/mocks/financeiro';

export default function FluxoPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-700 slide-in-from-bottom-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
           <div className="flex items-center gap-2 mb-2">
             <Badge className="bg-blue-600 text-white border-none text-[9px] font-mono uppercase tracking-tighter rounded">Financeiro</Badge>
             <span className="text-[10px] font-mono uppercase text-stone-400 tracking-widest">Controladoria / Fluxo de Caixa</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-stone-900 dark:text-stone-100">
             Fluxo de <span className="text-stone-300 dark:text-stone-600 font-light italic">Caixa</span>
           </h1>
        </div>
      </div>

      <div className="bg-card border border-border p-8 rounded-2xl">
         <FinancialCharts cashFlow={financialMocks.cashFlow} expenses={financialMocks.expensesByCategory} />
      </div>
    </div>
  );
}
