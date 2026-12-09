import React from 'react'
import { Skeleton } from '@/components/ui'

export function HotelResultSkeleton() {
  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]" aria-hidden="true">
      <div className="flex flex-col md:flex-row">
        <Skeleton className="aspect-[4/3] w-full rounded-none md:aspect-auto md:min-h-[230px] md:w-[280px]" />
        <div className="flex flex-1 flex-col gap-3 p-5 md:flex-row md:gap-6">
          <div className="flex flex-1 flex-col gap-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
            <div className="mt-1 flex gap-2">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-16" />
            </div>
          </div>
          <div className="flex flex-row items-end justify-between gap-3 md:w-44 md:flex-col">
            <Skeleton className="h-10 w-28" />
            <Skeleton className="h-10 w-32" />
          </div>
        </div>
      </div>
    </div>
  )
}