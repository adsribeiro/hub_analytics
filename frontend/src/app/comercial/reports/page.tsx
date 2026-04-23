import React from 'react';
import ReportsClient from './ReportsClient';

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ReportsPage({ searchParams }: PageProps) {
  // We don't currently use searchParams in this page, 
  // but we await it to follow the pattern and avoid Next.js warnings/errors in some versions.
  await searchParams;
  
  return <ReportsClient />;
}
