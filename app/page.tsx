export const revalidate = 60

import type { Metadata } from 'next'
import Image from 'next/image'
import { KaomojiWave } from '@/components/KaomojiWave'
import { CurrentMedia } from '@/components/CurrentMedia'
import { NutshellNut } from '@/components/NutshellNut'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://jacqui.sh',
  },
}

export default function HomePage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 pb-16 pt-12">
      <h1 className="sr-only">Jacqui Shadforth</h1>
      <div className="flex flex-col gap-8 sm:flex-row sm:gap-6">
        <div className="flex shrink-0 justify-center sm:block">
          <Image
            src="/media/profile/headshot.jpeg"
            alt="Jacqui Shadforth"
            width={112}
            height={112}
            className="h-28 w-28 rounded-xl object-cover"
            priority
          />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="heading-pixel mb-4 flex items-center gap-2">
            Me in a nutshell
            <NutshellNut />
          </h2>
          <div className="text-muted-body content-stack">
            <p>I&rsquo;m an Aussie software developer and designer based in London.</p>
            <p>
              I enjoy translating complex technical concepts into everyday language. I obsess over
              the details, and I love building products that are intuitive and fun to use.
            </p>
            <p>
              Outside of work, I&rsquo;m into art, languages, AFL, and F1. I have a concerning
              obsession with dark history and dystopian fiction.
            </p>
            <p>
            My outlook on life is shaped by Buddhist values, thanks in large part to my mum&rsquo;s Thai heritage. I try to stay curious, grounded, and see the best in others. Always a work in progress.{' '}
              <KaomojiWave />
            </p>
          </div>
          <p className="homepage-last-updated mt-3">
            <span className="font-medium">Last updated</span>: 10 December 2026
          </p>

          <CurrentMedia />
        </div>
      </div>
    </div>
  )
}
