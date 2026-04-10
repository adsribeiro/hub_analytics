'use client';

import React, { useRef } from 'react';

interface FlashlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export const FlashlightCard = ({ children, className = "" }: FlashlightCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`flashlight-card p-6 rounded-lg h-full flex flex-col min-h-fit ${className}`}
    >
      <div className="relative z-10 flex flex-col h-full">
        {children}
      </div>
    </div>
  );
};
