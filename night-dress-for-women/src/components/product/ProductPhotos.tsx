import { useRef, useState } from 'react'
import { Photo } from '@/components/ui/Photo'
import type { ImageKey } from '@/data/images.generated'

/**
 * Product page gallery: swipe on phones, thumbnails beside the photo on larger
 * screens. Give it a key per colour so it starts on that colour's first photo.
 */
export function ProductPhotos({ images }: { images: readonly ImageKey[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const show = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: 'smooth' })

  return (
    <div className="lg:grid lg:grid-cols-[4.5rem_1fr] lg:gap-5">
      <div className="relative lg:col-start-2">
        <ul
          ref={track}
          aria-label="Product photos"
          tabIndex={0}
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] lg:rounded-b-[1.75rem]"
        >
          {images.map((name, i) => (
            <li key={name} className="w-full shrink-0 snap-start">
              <Photo
                name={name}
                priority={i === 0}
                sizes="(min-width: 1440px) 660px, (min-width: 1024px) 50vw, 100vw"
                className="aspect-[4/5] w-full bg-blush lg:max-h-[calc(100svh-9rem)] lg:min-h-[34rem]"
              />
            </li>
          ))}
        </ul>
        {images.length > 1 && (
          <p aria-hidden="true" className="absolute right-4 bottom-4 rounded-full bg-ivory px-3 py-1 text-sm tabular-nums lg:hidden">
            {index + 1} / {images.length}
          </p>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex flex-col gap-3 max-lg:hidden lg:col-start-1 lg:row-start-1">
          {images.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              aria-pressed={i === index}
              onClick={() => show(i)}
              className="rounded-b-xl border border-transparent p-0.5 transition-colors hover:border-rose aria-pressed:border-rosewood"
            >
              <Photo name={name} alt="" sizes="72px" className="aspect-[3/4] w-full rounded-b-[0.6rem]" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
