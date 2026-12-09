'use client'
import { useState } from 'react'
import { CabCard } from './CabCard'
import type { CabOption } from '@/services/cabService'

export function CabResults({ cabs }: { cabs: CabOption[] }) {
  const [types, setTypes] = useState<string[]>([])
  const [seats, setSeats] = useState('0')
  const [sort, setSort] = useState('best')
  const categories = [...new Set(cabs.map(c => c.category))]
  const visible = cabs.filter(c => (!types.length || types.includes(c.category)) && c.passengerCapacity >= Number(seats))
  if (sort === 'fare') visible.sort((a,b) => Number(a.pricePerKm)-Number(b.pricePerKm))
  if (sort === 'base') visible.sort((a,b) => Number(a.baseFare)-Number(b.baseFare))
  if (sort === 'capacity') visible.sort((a,b) => b.passengerCapacity-a.passengerCapacity)
  return <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
    <aside className="rounded-2xl border border-[var(--color-border)] bg-white p-5 lg:sticky lg:top-[calc(var(--site-header-height)+12px)]">
      <div className="flex justify-between gap-2"><h2 className="font-bold">Filters</h2><button type="button" className="text-sm text-[var(--green-2)]" onClick={() => {setTypes([]);setSeats('0')}}>Reset</button></div>
      <fieldset className="mt-5 space-y-3 border-t border-[var(--color-border)] pt-4"><legend className="sr-only">Cab type</legend><p className="text-sm font-semibold">Cab type</p>{categories.map(type => <label key={type} className="flex items-center gap-3 text-sm"><input type="checkbox" className="accent-[#087c45]" checked={types.includes(type)} onChange={e => setTypes(old => e.target.checked ? [...old,type] : old.filter(t => t !== type))}/>{type}</label>)}</fieldset>
      <label className="mt-5 block border-t border-[var(--color-border)] pt-4 text-sm font-semibold">Minimum passengers<select value={seats} onChange={e=>setSeats(e.target.value)} className="mt-3 w-full rounded-lg border border-[var(--color-border)] p-3 font-normal"><option value="0">Any capacity</option>{[2,4,6,7].map(n=><option key={n} value={n}>{n}+ passengers</option>)}</select></label>
    </aside>
    <div className="min-w-0 space-y-4"><p role="status" className="text-sm text-[var(--color-text-secondary)]">{visible.length} vehicles found</p><div className="grid grid-cols-2 gap-2 rounded-2xl border border-[var(--color-border)] bg-white p-2 sm:grid-cols-4">{[['best','Best match'],['fare','Lowest per km'],['base','Lowest base fare'],['capacity','Most seats']].map(([id,label])=><button key={id} type="button" aria-pressed={sort===id} onClick={()=>setSort(id)} className={`rounded-xl p-3 text-sm font-semibold ${sort===id?'bg-[var(--green-dark)] text-white':'hover:bg-[var(--color-background)]'}`}>{label}</button>)}</div>{visible.length ? visible.map(c=><CabCard key={c.id} cab={c}/>) : <p className="rounded-xl border border-[var(--color-border)] bg-white p-8 text-center">No vehicles match your filters.</p>}</div>
  </div>
}
