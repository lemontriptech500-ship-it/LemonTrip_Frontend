import React from 'react'

export function FlightResultSkeleton() {
  const bar = 'rounded bg-[var(--color-border)]'
  return (
    <div className="animate-pulse overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]" aria-hidden="true">
      <div className="grid gap-4 p-4 sm:p-5 md:grid-cols-[168px_minmax(0,1fr)_190px] md:items-center md:gap-6">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-full bg-[var(--color-border)]" />
          <div className="flex flex-col gap-2">
            <div className={`h-3.5 w-20 ${bar}`} />
            <div className={`h-3 w-14 ${bar}`} />
          </div>
        </div>
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-5">
          <div className="flex flex-col gap-2"><div className={`h-6 w-16 ${bar}`} /><div className={`h-3.5 w-10 ${bar}`} /></div>
          <div className="flex flex-col items-center gap-2"><div className={`h-3 w-12 ${bar}`} /><div className="h-px w-full bg-[var(--color-border)]" /><div className={`h-3 w-16 ${bar}`} /></div>
          <div className="flex flex-col items-end gap-2"><div className={`h-6 w-16 ${bar}`} /><div className={`h-3.5 w-10 ${bar}`} /></div>
        </div>
        <div className="flex items-center justify-between md:flex-col md:items-end md:gap-3">
          <div className={`h-7 w-24 ${bar}`} />
          <div className="h-10 w-28 rounded-[var(--radius-md)] bg-[var(--color-border)]" />
        </div>
      </div>
      <div className="h-10 border-t border-[var(--color-border)] bg-[var(--color-background-soft)]" />
    </div>
  )
}