'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from '@/components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal, FilterX, User, MapPin, Calendar } from 'lucide-react';
import { api } from '@/lib/api';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface FilterOptions {
  anos: number[];
  gerentes: string[];
  supervisores: string[];
  representantes: string[];
  ufs: string[];
}

export const AdvancedFilters = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [options, setOptions] = useState<FilterOptions | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const response = await api.get('analytics/filters');
        setOptions(response.data);
      } catch (error) {
        console.error('Error fetching filter options:', error);
      }
    };
    if (isOpen && !options) {
      fetchOptions();
    }
  }, [isOpen, options]);

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== 'all') {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const clearFilters = () => {
    router.push(pathname, { scroll: false });
    setIsOpen(false);
  };

  const currentAno = searchParams.get('ano') || 'all';
  const currentMes = searchParams.get('mes') || 'all';
  const currentGerente = searchParams.get('gerente') || 'all';
  const currentSupervisor = searchParams.get('supervisor') || 'all';
  const currentRepresentante = searchParams.get('representante') || 'all';
  const currentUF = searchParams.get('uf') || 'all';

  const meses = [
    { v: '1', l: 'Janeiro' }, { v: '2', l: 'Fevereiro' }, { v: '3', l: 'Março' },
    { v: '4', l: 'Abril' }, { v: '5', l: 'Maio' }, { v: '6', l: 'Junho' },
    { v: '7', l: 'Julho' }, { v: '8', l: 'Agosto' }, { v: '9', l: 'Setembro' },
    { v: '10', l: 'Outubro' }, { v: '11', l: 'Novembro' }, { v: '12', l: 'Dezembro' }
  ];

  return (
    <TooltipProvider delay={300}>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <Tooltip>
          <TooltipTrigger render={
            <SheetTrigger 
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "h-9 gap-2 border-border bg-background/50 backdrop-blur-sm hover:bg-accent hover:text-accent-foreground transition-all shadow-sm cursor-pointer"
              )}
            >
              <SlidersHorizontal size={14} className="text-muted-foreground" />
              <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-foreground">Filtros Avançados</span>
              {searchParams.size > 0 && (
                <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
                  {searchParams.size}
                </span>
              )}
            </SheetTrigger>
          } />
          <TooltipContent className="bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 border-none px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest">
            Configurar filtros de análise
          </TooltipContent>
        </Tooltip>

        <SheetContent className="w-[350px] sm:w-[450px] border-l border-border bg-background/95 backdrop-blur-xl p-0 flex flex-col">
          <SheetHeader className="p-6 pb-4 border-b border-border bg-muted/10">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <SlidersHorizontal size={16} />
              <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Configuração de Análise</span>
            </div>
            <SheetTitle className="text-2xl font-display font-bold tracking-tight text-foreground">Filtros</SheetTitle>
            <SheetDescription className="text-xs font-mono text-muted-foreground uppercase tracking-tighter">
              Refine os dados para obter insights específicos
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
            {/* TEMPO */}
            <div className="space-y-4">
              <h4 className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">
                <Calendar size={12} /> Período Temporal
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono uppercase text-muted-foreground ml-1">Ano</span>
                  <Select value={currentAno} onValueChange={(v) => updateFilter('ano', v ?? '')}>
                    <SelectTrigger className="bg-background border-border h-10 text-xs font-mono text-foreground">
                      <SelectValue placeholder="Ano" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      {options?.anos.map(ano => (
                        <SelectItem key={ano} value={ano.toString()}>{ano}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono uppercase text-muted-foreground ml-1">Mês</span>
                  <Select value={currentMes} onValueChange={(v) => updateFilter('mes', v ?? '')}>
                    <SelectTrigger className="bg-background border-border h-10 text-xs font-mono text-foreground">
                      <SelectValue placeholder="Mês" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      {meses.map(m => (
                        <SelectItem key={m.v} value={m.v}>{m.l}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator className="bg-border opacity-50" />

            {/* ESTRUTURA COMERCIAL */}
            <div className="space-y-4">
              <h4 className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">
                <User size={12} /> Estrutura Comercial
              </h4>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono uppercase text-muted-foreground ml-1">Gerente Regional</span>
                  <Select value={currentGerente} onValueChange={(v) => updateFilter('gerente', v ?? '')}>
                    <SelectTrigger className="bg-background border-border h-10 text-xs font-mono text-foreground">
                      <SelectValue placeholder="Selecione o Gerente" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos Gerentes</SelectItem>
                      {options?.gerentes.map(g => (
                        <SelectItem key={g} value={g}>{g}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono uppercase text-muted-foreground ml-1">Supervisor</span>
                  <Select value={currentSupervisor} onValueChange={(v) => updateFilter('supervisor', v ?? '')}>
                    <SelectTrigger className="bg-background border-border h-10 text-xs font-mono text-foreground">
                      <SelectValue placeholder="Selecione o Supervisor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos Supervisores</SelectItem>
                      {options?.supervisores.map(s => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono uppercase text-muted-foreground ml-1">Representante</span>
                  <Select value={currentRepresentante} onValueChange={(v) => updateFilter('representante', v ?? '')}>
                    <SelectTrigger className="bg-background border-border h-10 text-xs font-mono text-foreground">
                      <SelectValue placeholder="Buscar Representante" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos Representantes</SelectItem>
                      {options?.representantes.map(r => (
                        <SelectItem key={r} value={r}>{r}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator className="bg-border opacity-50" />

            {/* LOCALIZAÇÃO */}
            <div className="space-y-4">
              <h4 className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">
                <MapPin size={12} /> Localização
              </h4>
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono uppercase text-muted-foreground ml-1">Estado (UF)</span>
                <Select value={currentUF} onValueChange={(v) => updateFilter('uf', v ?? '')}>
                  <SelectTrigger className="bg-background border-border h-10 text-xs font-mono text-foreground">
                    <SelectValue placeholder="Todas as Regiões" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos os Estados</SelectItem>
                    {options?.ufs.map(uf => (
                      <SelectItem key={uf} value={uf}>{uf}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <SheetFooter className="p-6 bg-muted/20 dark:bg-muted/5 border-t border-border mt-auto">
            <div className="flex w-full gap-3">
              <Button 
                variant="outline" 
                onClick={clearFilters}
                className="flex-1 border-border text-muted-foreground hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 font-mono text-[10px] uppercase tracking-widest h-11 transition-colors"
              >
                <FilterX size={14} className="mr-2" /> Limpar
              </Button>
              <Button 
                onClick={() => setIsOpen(false)}
                className="flex-1 bg-primary text-primary-foreground font-mono text-[10px] uppercase tracking-widest h-11 shadow-lg shadow-black/10 transition-all duration-200 hover:scale-[1.02] hover:shadow-xl hover:bg-primary/90 active:scale-[0.98]"
              >
                Aplicar Filtros
              </Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </TooltipProvider>
  );
};
