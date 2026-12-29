import { Photo } from '@/components/ui/Photo'
import { PendingNote } from '@/components/ui/PendingNote'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/config/site'
import type { ImageKey } from '@/data/images.generated'

const photos: { name: ImageKey; focus?: string }[] = [
  { name: 'social-3', focus: '50% 25%' },
  { name: 'social-2' },
  { name: 'social-1' },
  { name: 'social-4', focus: '50% 25%' },
  { name: 'social-5', focus: '50% 70%' },
  { name: 'social-6', focus: '50% 80%' },
]

export function SocialGallery() {
  const instagram = site.social.find((s) => s.name === 'Instagram')?.url
  return (
    <section aria-labelledby="social-title" className="section pb-0!">
      <div className="shell flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <SectionHeading id="social-title" title="Follow Along With Us." />
        {instagram ? (
          <a href={instagram} rel="noopener" className="link-line font-medium text-rosewood">
            See us on Instagram
          </a>
        ) : (
          <PendingNote>add your Instagram link.</PendingNote>
        )}
      </div>
      <ul className="shelf mt-10 flex gap-2 lg:mt-14 lg:grid lg:grid-cols-6 lg:gap-3">
        {photos.map((photo) => (
          <li key={photo.name} className="w-[44vw] shrink-0 sm:w-[30vw] lg:w-auto">
            <Photo
              name={photo.name}
              focus={photo.focus}
              sizes="(min-width: 1024px) 17vw, (min-width: 640px) 30vw, 44vw"
              className="aspect-[4/5] w-full"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
