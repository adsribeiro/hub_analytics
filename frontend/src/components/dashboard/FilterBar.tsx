'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { FilterX, Search } from 'lucide-react';
import { api } from '@/lib/api';

interface FilterOptions {
  anos: number[];
  gerentes: string[];
  supervisores: string[];
  representantes: string[];
  ufs: string[];
}

export const FilterBar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [options, setOptions] = useState<FilterOptions | null>(null);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        // Removida a barra inicial para respeitar a baseURL /api/v1
        const response = await api.get('analytics/filters');
        setOptions(response.data);
      } catch (error) {
        console.error('Error fetching filter options:', error);
      }
    };
    fetchOptions();
  }, []);

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== 'all') {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const clearFilters = () => {
    router.push(pathname);
  };

  const currentAno = searchParams.get('ano') || 'all';
  const currentMes = searchParams.get('mes') || 'all';
  const currentGerente = searchParams.get('gerente') || 'all';
  const currentUF = searchParams.get('uf') || 'all';

  const meses = [
    { v: '1', l: 'Janeiro' }, { v: '2', l: 'Fevereiro' }, { v: '3', l: 'Março' },
    { v: '4', l: 'Abril' }, { v: '5', l: 'Maio' }, { v: '6', l: 'Junho' },
    { v: '7', l: 'Julho' }, { v: '8', l: 'Agosto' }, { v: '9', l: 'Setembro' },
    { v: '10', l: 'Outubro' }, { v: '11', l: 'Novembro' }, { v: '12', l: 'Dezembro' }
  ];

  return (
    <div className="flex flex-wrap items-center gap-3 p-4 bg-white/40 backdrop-blur-md border border-stone-200 rounded-xl mb-8">
      <div className="flex items-center gap-2 text-stone-400 mr-2">
        <Search size={16} />
        <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Filtros</span>
      </div>

      <Select value={currentAno} onValueChange={(v) => updateFilter('ano', v ?? '')}>
        <SelectTrigger className="w-[110px] h-9 bg-white/50 border-stone-200 text-xs font-mono">
          <SelectValue placeholder="Ano" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos Anos</SelectItem>
          {options?.anos.map(ano => (
            <SelectItem key={ano} value={ano.toString()}>{ano}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={currentMes} onValueChange={(v) => updateFilter('mes', v ?? '')}>
        <SelectTrigger className="w-[130px] h-9 bg-white/50 border-stone-200 text-xs font-mono">
          <SelectValue placeholder="Mês" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos Meses</SelectItem>
          {meses.map(m => (
            <SelectItem key={m.v} value={m.v}>{m.l}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={currentGerente} onValueChange={(v) => updateFilter('gerente', v ?? '')}>
        <SelectTrigger className="w-[180px] h-9 bg-white/50 border-stone-200 text-xs font-mono">
          <SelectValue placeholder="Gerente" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos Gerentes</SelectItem>
          {options?.gerentes.map(g => (
            <SelectItem key={g} value={g}>{g}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={currentUF} onValueChange={(v) => updateFilter('uf', v ?? '')}>
        <SelectTrigger className="w-[100px] h-9 bg-white/50 border-stone-200 text-xs font-mono">
          <SelectValue placeholder="Estado" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos</SelectItem>
          {options?.ufs.map(uf => (
            <SelectItem key={uf} value={uf}>{uf}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button 
        variant="ghost" 
        size="sm" 
        onClick={clearFilters}
        className="ml-auto text-stone-400 hover:text-red-600 hover:bg-red-50 h-9 gap-2 px-3 transition-colors"
      >
        <FilterX size={14} />
        <span className="text-[10px] font-mono uppercase tracking-widest">Limpar</span>
      </Button>
    </div>
  );
};
