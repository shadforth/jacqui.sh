export const revalidate = 60

import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { KaomojiWave } from '@/components/KaomojiWave'
import { NutshellNut } from '@/components/NutshellNut'
import { CurrentMedia } from '@/components/CurrentMedia'
import { TileGrid } from '@/components/TileGrid'
import { quickLinkClassName } from '@/lib/quick-link'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://jacqui.sh',
  },
}

export default function HomePage() {
  return (
    <>
      <div className="hero-banner">
        <section className="hero-cut-paper">
          <div className="hero-copy">
            <h1 className="hero-title">
              Hi! I&rsquo;m <em>Jacqui.</em>
            </h1>
            <p className="hero-role">Software developer and designer</p>
          </div>
          <TileGrid />
        </section>
      </div>
      <div className="container mx-auto max-w-2xl px-4 pb-16 pt-8">
        <p className="text-muted-body mb-10">Welcome to my space of personal curiosities.</p>

        <section className="mb-14">
          <h2 className="heading-pixel">Quick links</h2>
          <ul className="quick-links-list">
            <li>
              <Link href="/writing" className={quickLinkClassName}>
                Writing
              </Link>
              <span className="text-muted">
                {' '}
                occasionally about software, systems, and other detours
              </span>
            </li>
            <li>
              <Link href="/building" className={quickLinkClassName}>
                Building
              </Link>
              <span className="text-muted"> software and tools with people smarter than me</span>
            </li>
            <li>
              <Link href="/creating" className={quickLinkClassName}>
                Creating
              </Link>
              <span className="text-muted"> art, food, and whatever else takes my fancy</span>
            </li>
            <li>
              <Link href="/reading" className={quickLinkClassName}>
                Reading
              </Link>
              <span className="text-muted"> something depressing, probably</span>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="heading-pixel flex items-center gap-2 mb-4">
            Me in a nutshell
            <NutshellNut />
            <Image
              src="/media/profile/headshot.jpeg"
              alt="Jacqui Shadforth"
              width={48}
              height={48}
              className="rounded-lg object-cover"
            />
          </h2>
          <div className="text-muted-body content-stack">
            <p>I&rsquo;m an Aussie software developer and designer based in London.</p>
            <p>
              I enjoy translating complex technical concepts into everyday language. I
              obsess over the details, and I love building products that are intuitive and fun to use.
            </p>
            <p>
              Outside of work, I&rsquo;m into art, languages, AFL, and F1. I have a concerning
              obsession with dark history and dystopian fiction. My outlook on life is shaped by
              spiritual and Buddhist values, thanks in large part to my mum&rsquo;s Thai heritage—trying
              to stay curious, grounded, and see the best in others. Always a work in
              progress. <KaomojiWave />
            </p>
            <p>I&rsquo;m glad you&rsquo;re here! Thanks for stopping by.</p>
          </div>
        </section>
        <section className="mt-2">
          <span className="homepage-last-updated">
            <span className="font-medium">Last updated</span>: 28 November 2026
          </span>
        </section>

        <CurrentMedia />
      </div>
    </>
  )
}
