'use client';

import React, { useState } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
} from 'react-simple-maps';
import { scaleLinear } from 'd3-scale';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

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
  const mapKey = JSON.stringify(data);
  const maxSales = Math.max(...data.map(d => d.sales), 1);
  
  const colorScale = scaleLinear<string>()
    .domain([0, maxSales])
    .range(["#e7e5e4", "#1c1917"]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="w-full h-[600px] bg-white/50 backdrop-blur-md rounded-xl border border-stone-200 p-4 relative overflow-hidden" key={mapKey}>
      <div className="absolute top-6 left-6 z-10">
        <h3 className="text-lg font-display font-bold text-stone-900">Distribuição Geográfica</h3>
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
                          fill={regionData ? colorScale(regionData.sales) : "#f5f5f4"}
                          stroke="#fff"
                          strokeWidth={0.5}
                          style={{
                            default: { outline: "none" },
                            hover: { fill: "#78716c", outline: "none", cursor: "pointer" },
                            pressed: { outline: "none" },
                          }}
                        />
                      }
                    />
                    <TooltipContent className="bg-stone-900 text-white border-none p-3 rounded-lg shadow-xl">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-mono uppercase tracking-tighter text-stone-400">{ufName}</span>
                        <span className="text-sm font-bold">{regionData ? formatCurrency(regionData.sales) : "Sem vendas"}</span>
                        {regionData && (
                          <span className="text-[9px] font-mono text-stone-500">{regionData.orders} pedidos realizados</span>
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

      <div className="absolute bottom-6 right-6 flex flex-col gap-2 bg-white/80 p-3 rounded-lg border border-stone-100 shadow-sm">
        <span className="text-[9px] font-mono uppercase tracking-widest text-stone-500">Intensidade de Vendas</span>
        <div className="h-2 w-32 bg-gradient-to-r from-stone-200 to-stone-900 rounded-full" />
        <div className="flex justify-between text-[8px] font-mono text-stone-400">
          <span>R$ 0</span>
          <span>{formatCurrency(maxSales)}</span>
        </div>
      </div>
    </div>
  );
};
