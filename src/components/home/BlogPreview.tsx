import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui'
import { getBlogPosts } from '@/services/blogService'
import { blogPosts as fallbackPosts } from '@/data/blogPosts'

export async function BlogPreview() {
  let posts = fallbackPosts.slice(0, 3)
  try {
    posts = (await getBlogPosts()).slice(0, 3)
  } catch {
    // Keep the homepage renderable while the blog API recovers.
  }
  const [feature, ...stories] = posts

  return (
    <section id="travel-stories" className="bg-[#f2f2f2] pb-6 sm:pb-8">
      <Container>
        {/* White card on grey page background (MakeMyTrip-style) */}
        <div className="rounded-[20px] bg-white p-4 shadow-[0_12px_32px_-18px_rgba(4,45,27,0.25)] ring-1 ring-black/5 sm:p-6 lg:p-8">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--green-2)]">Travel inspiration</p>
              <h2 className="mt-2 font-heading text-[clamp(1.65rem,7vw,2.25rem)] font-semibold leading-tight tracking-tight text-[var(--color-text-primary)]">Stories for the road ahead</h2>
              <p className="mt-2 text-sm leading-snug text-[var(--color-text-muted)]">Ideas, guides and local finds for your next journey.</p>
            </div>
            <Link href="/blog" className="mb-0.5 inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[var(--green-dark)] hover:text-[var(--green-2)] sm:text-sm">All travel stories <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>

          {feature && <div className="mt-5 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
            <Link href={`/blog/${feature.id}`} className="group relative min-h-[320px] overflow-hidden rounded-2xl bg-neutral-800 sm:min-h-[390px]">
              {feature.imageUrl && <Image src={feature.imageUrl} alt="" fill sizes="(max-width: 1023px) 100vw, 60vw" className="object-cover transition duration-700 group-hover:scale-105" />}
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/90">{feature.category} · {feature.readTime ?? 'Travel story'}</span>
                <span className="mt-2 block max-w-2xl font-heading text-3xl font-semibold leading-tight sm:text-4xl">{feature.title}</span>
                <span className="mt-2 block max-w-xl text-sm leading-relaxed text-white/80 line-clamp-2">{feature.excerpt}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">Read the story <ArrowRight size={16} aria-hidden="true" /></span>
              </span>
            </Link>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {stories.map((post) => (
                <Link key={post.id} href={`/blog/${post.id}`} className="group grid min-h-[150px] grid-cols-[38%_1fr] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-[0_8px_24px_-18px_rgba(4,45,27,0.45)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-24px_rgba(4,45,27,0.55)] sm:min-h-0 lg:grid-cols-[40%_1fr]">
                  <span className={`relative min-h-[145px] overflow-hidden ${post.imageFallbackColor}`}>
                    {post.imageUrl && <Image src={post.imageUrl} alt="" fill sizes="(max-width: 1023px) 40vw, 20vw" className="object-cover transition duration-500 group-hover:scale-105" />}
                  </span>
                  <span className="flex flex-col justify-center p-4 sm:p-5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--green-2)]">{post.category}</span>
                    <span className="mt-2 line-clamp-2 font-heading text-xl font-semibold leading-tight text-neutral-900">{post.title}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wide text-[var(--green-dark)] transition-colors group-hover:text-[var(--green-2)]">Read story <ArrowRight size={13} aria-hidden="true" /></span>
                  </span>
                </Link>
              ))}
            </div>
          </div>}
        </div>
      </Container>
    </section>
  )
}