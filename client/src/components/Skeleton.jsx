import React from 'react';

export function Skeleton({ className = '' }) {
  return <div className={`animate-pulse rounded-lg bg-white/10 ${className}`} aria-hidden="true" />;
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[16px] border border-[rgba(255,210,74,0.15)] bg-[#0B211A]">
      <Skeleton className="h-[220px] w-full rounded-none sm:h-[240px]" />
      <div className="p-[18px]">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="mt-4 h-8 w-28 rounded-full" />
        <div className="mt-4 flex items-center justify-between">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-9 w-9 rounded-full" />
        </div>
      </div>
    </div>
  );
}
