'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="space-y-10 animate-pulse pb-20">
      {/* SKELETON HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <div className="h-5 w-48 bg-stone-200 dark:bg-stone-800 rounded-md" />
          <div className="h-16 w-80 md:w-[500px] bg-stone-300 dark:bg-stone-700 rounded-xl" />
        </div>
      </div>

      {/* SKELETON KPI GRID */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-sm" />
        ))}
      </div>

      {/* SKELETON CHART SECTION */}
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-4 w-40 bg-stone-200 dark:bg-stone-800 rounded" />
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
        </div>
        
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="h-[400px] bg-stone-50 dark:bg-stone-900/50 border border-stone-200 dark:border-stone-800 rounded-2xl flex items-center justify-center">
            <Loader2 className="animate-spin text-stone-300 dark:text-stone-700 size-10" />
          </div>
          <div className="h-[400px] bg-stone-50 dark:bg-stone-900/50 border border-stone-200 dark:border-stone-800 rounded-2xl flex items-center justify-center">
            <Loader2 className="animate-spin text-stone-300 dark:text-stone-700 size-10" />
          </div>
        </div>
      </div>

      {/* SKELETON TABLE/LIST AREA */}
      <div className="space-y-4">
        <div className="h-12 w-full bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 w-full bg-stone-50 dark:bg-stone-900/30 border border-stone-100 dark:border-stone-800/50 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
