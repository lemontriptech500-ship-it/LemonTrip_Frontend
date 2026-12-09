'use client'
import { useState } from 'react'
import { SlidersHorizontal, BusFront } from 'lucide-react'
import type { BusOption } from '@/data/buses'
import { BusResultCard } from './BusResultCard'

const price = (b: BusOption) => Number(b.price.match(/[\d,]+(?:\.\d+)?/)?.[0].replace(/,/g, '') ?? Infinity)
const duration = (b: BusOption) => {
  const h = b.duration.match(/(\d+)\s*h/i), m = b.duration.match(/(\d+)\s*m/i)
  return h || m ? Number(h?.[1] ?? 0)*60 + Number(m?.[1] ?? 0) : Infinity
}
const departure = (b: BusOption) => {
  const m = b.departure.match(/(\d+):(\d+)\s*(AM|PM)?/i)
  if (!m) return Infinity
  const h = Number(m[1]); return (m[3] ? h%12 + (m[3].toUpperCase()==='PM'?12:0) : h)*60 + Number(m[2])
}
const sorts = ['Best match','Cheapest','Fastest','Earliest'] as const
const periods = ['Before 6 AM','6 AM – 12 PM','12 PM – 6 PM','After 6 PM']
export function BusResults({ buses, from, to, travelDate }: { buses: BusOption[]; from?: string; to?: string; travelDate?: string }) {
  const [types,setTypes] = useState<string[]>([])
  const [times,setTimes] = useState<number[]>([])
  const [available,setAvailable] = useState(false)
  const [budget,setBudget] = useState('')
  const [sort,setSort] = useState<typeof sorts[number]>('Best match')
  const [open,setOpen] = useState(false)
  const busTypes = [...new Set(buses.map(b=>b.busType))]
  const reset = () => {setTypes([]);setTimes([]);setAvailable(false);setBudget('')}
  const results = buses.filter(b => (!types.length || types.includes(b.busType)) && (!times.length || times.includes(Math.floor(departure(b)/360))) && (!available || b.seatsLeft>0) && (!budget || price(b)<=Number(budget)))
  const metric = sort==='Cheapest'?price:sort==='Fastest'?duration:departure
  if(sort!=='Best match') results.sort((a,b)=>metric(a)-metric(b))
  const cheapest = [...results].sort((a,b)=>price(a)-price(b))[0]
  const fastest = [...results].sort((a,b)=>duration(a)-duration(b))[0]
  const earliest = [...results].sort((a,b)=>departure(a)-departure(b))[0]
  const check = 'h-4 w-4 accent-[var(--green-2)]'
  return <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
    <button type="button" onClick={()=>setOpen(!open)} aria-expanded={open} className="flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white p-3 font-bold lg:hidden"><SlidersHorizontal size={18}/> Filters</button>
    <aside className={`${open?'block':'hidden'} w-full shrink-0 rounded-2xl border border-[var(--color-border)] bg-white lg:sticky lg:top-[calc(var(--site-header-height)+12px)] lg:block lg:max-h-[calc(100vh-var(--site-header-height)-24px)] lg:w-[300px] lg:overflow-y-auto`}>
      <div className="flex items-center justify-between border-b border-neutral-200 p-5"><h2 className="font-bold">Filters</h2><button onClick={reset} className="text-sm font-semibold text-[var(--green-2)]">Clear all</button></div>
      <div className="space-y-3 border-b border-neutral-200 p-5"><h3 className="font-bold">Bus type</h3>{busTypes.map(t=><label key={t} className="flex items-center gap-3 text-sm"><input type="checkbox" className={check} checked={types.includes(t)} onChange={()=>setTypes(v=>v.includes(t)?v.filter(x=>x!==t):[...v,t])}/>{t}</label>)}</div>
      <div className="space-y-3 border-b border-neutral-200 p-5"><h3 className="font-bold">Departure time</h3>{periods.map((t,i)=><label key={t} className="flex items-center gap-3 text-sm"><input type="checkbox" className={check} checked={times.includes(i)} onChange={()=>setTimes(v=>v.includes(i)?v.filter(x=>x!==i):[...v,i])}/>{t}</label>)}</div>
      <div className="space-y-3 border-b border-neutral-200 p-5"><h3 className="font-bold">Price</h3><label className="block text-sm">Maximum fare (INR)<input type="number" min="0" value={budget} onChange={e=>setBudget(e.target.value)} placeholder="Any price" className="mt-2 w-full rounded-lg border border-neutral-200 p-2"/></label></div>
      <div className="space-y-3 p-5"><h3 className="font-bold">Seat availability</h3><label className="flex items-center gap-3 text-sm"><input type="checkbox" className={check} checked={available} onChange={e=>setAvailable(e.target.checked)}/> Available seats only</label></div>
    </aside>
    <main className="min-w-0 flex-1">
      <h1 className="text-2xl font-extrabold tracking-tight">{from && to ? `Buses from ${from} to ${to}` : 'Find your bus'}</h1>
      <div className="mb-5 mt-1 flex flex-wrap justify-between gap-2 text-sm text-[var(--color-text-secondary)]"><span>Compare fares and comfortable intercity rides.</span><span>{results.length} of {buses.length} buses</span></div>
      <div className="mb-4 grid grid-cols-2 gap-1 rounded-2xl border border-neutral-200 bg-white p-1.5 sm:grid-cols-4">{sorts.map((s,i)=><button key={s} type="button" aria-pressed={sort===s} onClick={()=>setSort(s)} className={`rounded-xl px-4 py-3 text-left text-sm font-bold ${sort===s?'bg-[var(--green-dark)] text-white':'hover:bg-neutral-50'}`}>{s}<span className="block text-xs font-normal opacity-80">{i===1?cheapest?.price:i===2?fastest?.duration:i===3?earliest?.departure:''}</span></button>)}</div>
      <div className="mb-5 flex flex-wrap gap-2">{busTypes.map(t=><button key={t} type="button" aria-pressed={types.includes(t)} onClick={()=>setTypes(v=>v.includes(t)?v.filter(x=>x!==t):[...v,t])} className={`rounded-full border px-4 py-2 text-xs font-semibold ${types.includes(t)?'border-[var(--green-2)] bg-green-50 text-[var(--green-dark)]':'border-neutral-200 bg-white'}`}>{t}</button>)}</div>
      {results.length ? <div className="space-y-5">{results.map(b=><BusResultCard key={b.id} bus={b} travelDate={travelDate}/>)}</div> : <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center"><BusFront className="mx-auto mb-3 text-[var(--green-2)]" size={36}/><h2 className="font-bold">No buses found</h2><p className="mt-2 text-sm text-neutral-500">{buses.length?'Try changing your filters.':'Try another route or travel date.'}</p>{buses.length>0 && <button onClick={reset} className="mt-4 rounded-lg bg-[var(--yellow)] px-5 py-2 font-bold">Reset filters</button>}</div>}
    </main>
  </div>
}
