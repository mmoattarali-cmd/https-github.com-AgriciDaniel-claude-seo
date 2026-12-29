import { useState } from 'react'
import { Photo } from '@/components/ui/Photo'
import type { ImageKey } from '@/data/images.generated'

/** Main photo with thumbnails. Give it a key per colour so it starts on that colour's first photo. */
export function ProductGallery({ images, sizes }: { images: readonly ImageKey[]; sizes: string }) {
  const [index, setIndex] = useState(0)
  return (
    <div className="relative">
      <Photo name={images[index] ?? images[0]!} sizes={sizes} className="aspect-[4/5] w-full bg-blush" />
      {images.length > 1 && (
        <div className="absolute bottom-4 left-4 flex gap-2">
          {images.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className="rounded-b-lg border-2 border-ivory transition-colors aria-pressed:border-rosewood"
            >
              <Photo name={name} alt="" sizes="56px" className="aspect-[3/4] w-13 rounded-b-md" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
