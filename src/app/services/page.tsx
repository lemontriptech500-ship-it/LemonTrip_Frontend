import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  BusFront,
  CarFront,
  FileText,
  Hotel,
  Plane,
  ShieldCheck,
  Sparkles,
  TrainFront,
} from 'lucide-react'
import { Button, Card, Container } from '@/components/ui'
import { PageIntro } from '@/components/common/PageIntro'

export const metadata: Metadata = {
  title: 'Travel Services',
  description: 'Explore flights, hotels, buses, trains, packages, and visa services from LemonTrip.',
}

const services = [
  {
    title: 'Flights',
    description: 'Compare routes, choose your fare, and book domestic or international flights.',
    href: '/flights',
    icon: Plane,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=900&q=85',
  },
  {
    title: 'Hotels',
    description: 'Find comfortable stays with flexible room, date, and guest options.',
    href: '/hotels',
    icon: Hotel,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=85',
  },
  {
    title: 'Bus Tickets',
    description: 'Plan practical city-to-city journeys with a simple bus search experience.',
    href: '/buses',
    icon: BusFront,
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=900&q=85',
  },
  {
    title: 'City Cabs',
    description: 'Find a city cab for airport pickups, everyday rides, and trips beyond the city.',
    href: '/cabs',
    icon: CarFront,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=85',
  },
  {
    title: 'Train Tickets',
    description: 'Search routes and travel classes for smooth rail journeys across India.',
    href: '/trains',
    icon: TrainFront,
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=900&q=85',
  },
  {
    title: 'Holiday Packages',
    description: 'Discover curated itineraries with stays, experiences, and memorable escapes.',
    href: '/packages',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=85',
  },
  {
    title: 'Visa Services',
    description: 'Understand requirements and get guided support for your travel documents.',
    href: '/visa',
    icon: FileText,
    image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=900&q=85',
  },
]

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <PageIntro title="Travel services" description="Book transport and stays, explore holidays, or get help with your visa.">
        <Link href="/contact" className="offer-action">Talk to our travel team <ArrowRight size={15} aria-hidden="true" /></Link>
      </PageIntro>
      <section className="pb-8">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.href} padding="none" hover className="group flex h-full flex-col p-3">
                  <div className="relative h-32 overflow-hidden rounded-xl bg-[var(--color-background-soft)] sm:h-36">
                    <Image src={service.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  <div className="flex flex-1 flex-col px-1 pt-3">
                    <h2 className="mb-1.5 flex items-center gap-2 text-lg font-bold text-black">
                      <Icon size={17} aria-hidden="true" className="text-[var(--green-2)]" />
                      {service.title}
                    </h2>
                    <p className="text-body-sm flex-1 text-neutral-600">{service.description}</p>
                    <div className="mt-2">
                      <Link href={service.href} className="offer-action">Explore {service.title} <ArrowRight size={15} aria-hidden="true" /></Link>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </Container>
      </section>

      <section className="border-t border-[var(--color-border)] bg-white py-7">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 shrink-0 text-[var(--green)]" size={24} />
              <div>
                <h2 className="text-h3 text-black">A smoother way to plan</h2>
                <p className="mt-1 text-body-sm text-neutral-600">Secure booking flows, clear information, and support when you need it.</p>
              </div>
            </div>
            <Button asChild icon={<ArrowRight size={15} />} iconPosition="right">
              <Link href="/flights">Start planning</Link>
            </Button>
          </div>
        </Container>
      </section>
    </div>
  )
}
