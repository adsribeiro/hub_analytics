'use client';

import React, { useState } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
} from 'react-simple-maps';
import { scaleLinear } from 'd3-scale';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useTheme } from 'next-themes';

// GeoJSON do Brasil (Estados) - URL Validada e Ativa
const geoUrl = "https://raw.githubusercontent.com/fititnt/gis-dataset-brasil/master/uf/geojson/uf.json";

// Mapeamento manual para evitar problemas de encoding (acentuação) do arquivo externo
const UF_NAMES: Record<string, string> = {
  'AC': 'Acre', 'AL': 'Alagoas', 'AP': 'Amapá', 'AM': 'Amazonas',
  'BA': 'Bahia', 'CE': 'Ceará', 'DF': 'Distrito Federal', 'ES': 'Espírito Santo',
  'GO': 'Goiás', 'MA': 'Maranhão', 'MT': 'Mato Grosso', 'MS': 'Mato Grosso do Sul',
  'MG': 'Minas Gerais', 'PA': 'Pará', 'PB': 'Paraíba', 'PR': 'Paraná',
  'PE': 'Pernambuco', 'PI': 'Piauí', 'RJ': 'Rio de Janeiro', 'RN': 'Rio Grande do Norte',
  'RS': 'Rio Grande do Sul', 'RO': 'Rondônia', 'RR': 'Roraima', 'SC': 'Santa Catarina',
  'SP': 'São Paulo', 'SE': 'Sergipe', 'TO': 'Tocantins'
};

interface RegionalData {
  SIGUFS: string;
  sales: number;
  orders: number;
}

interface BrazilMapProps {
  data: RegionalData[];
}

export const BrazilMap = ({ data }: BrazilMapProps) => {
  const { theme } = useTheme();
  const mapKey = JSON.stringify(data);
  const maxSales = Math.max(...data.map(d => d.sales), 1);
  
  // No modo Dark, usamos cores que "brilham" mais (escala reversa ou cores vivas)
  const range = theme === 'dark' 
    ? ["#292524", "#fafaf9"] // Stone-800 to Stone-50
    : ["#e7e5e4", "#1c1917"]; // Stone-200 to Stone-900

  const colorScale = scaleLinear<string>()
    .domain([0, maxSales])
    .range(range);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="w-full h-[600px] bg-white/50 dark:bg-stone-900/50 backdrop-blur-md rounded-xl border border-stone-200 dark:border-stone-800 p-4 relative overflow-hidden" key={mapKey}>
      <div className="absolute top-6 left-6 z-10">
        <h3 className="text-lg font-display font-bold text-stone-900 dark:text-stone-100">Distribuição Geográfica</h3>
        <p className="text-[10px] font-mono uppercase tracking-widest text-stone-400">Volume de vendas por estado (UF)</p>
      </div>

      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 900,
          center: [-52, -15]
        }}
        className="w-full h-full"
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const ufCode = geo.properties.UF_05;
              const regionData = data.find(d => d.SIGUFS === ufCode);
              const ufName = UF_NAMES[ufCode] || geo.properties.NOME_UF;
              
              return (
                <TooltipProvider key={geo.rsmKey}>
                  <Tooltip delayDuration={0}>
                    <TooltipTrigger 
                      render={
                        <Geography
                          geography={geo}
                          fill={regionData ? colorScale(regionData.sales) : (theme === 'dark' ? "#1c1917" : "#f5f5f4")}
                          stroke={theme === 'dark' ? "#292524" : "#fff"}
                          strokeWidth={0.5}
                          style={{
                            default: { outline: "none" },
                            hover: { fill: theme === 'dark' ? "#78716c" : "#78716c", outline: "none", cursor: "pointer" },
                            pressed: { outline: "none" },
                          }}
                        />
                      }
                    />
                    <TooltipContent className="bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 border-none p-3 rounded-lg shadow-xl">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-mono uppercase tracking-tighter text-stone-400 dark:text-stone-500">{ufName}</span>
                        <span className="text-sm font-bold">{regionData ? formatCurrency(regionData.sales) : "Sem vendas"}</span>
                        {regionData && (
                          <span className="text-[9px] font-mono text-stone-500 dark:text-stone-400">{regionData.orders} pedidos realizados</span>
                        )}
                      </div>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              );
            })
          }
        </Geographies>
      </ComposableMap>

      <div className="absolute bottom-6 right-6 flex flex-col gap-2 bg-white/80 dark:bg-stone-900/80 p-3 rounded-lg border border-stone-100 dark:border-stone-800 shadow-sm">
        <span className="text-[9px] font-mono uppercase tracking-widest text-stone-500">Intensidade de Vendas</span>
        <div className={`h-2 w-32 rounded-full ${theme === 'dark' ? 'bg-gradient-to-r from-stone-800 to-stone-50' : 'bg-gradient-to-r from-stone-200 to-stone-900'}`} />
        <div className="flex justify-between text-[8px] font-mono text-stone-400">
          <span>R$ 0</span>
          <span>{formatCurrency(maxSales)}</span>
        </div>
      </div>
    </div>
  );
};
