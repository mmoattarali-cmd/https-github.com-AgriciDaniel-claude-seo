import { images, type ImageKey } from '@/data/images.generated'

interface PhotoProps {
  name: ImageKey
  /** How wide the photo is on screen, as in the HTML sizes attribute. */
  sizes: string
  className?: string
  /** object-position used when the frame crops the photo. */
  focus?: string
  /** Load straight away. Only for the photo visible when the page opens. */
  priority?: boolean
  /** Pass an empty string when nearby text already describes the photo. */
  alt?: string
}

export function Photo({ name, sizes, className = '', focus, priority = false, alt }: PhotoProps) {
  const image = images[name]
  const src = (w: number) => `/images/${name}-${w}.webp`
  return (
    <img
      src={src(image.widths[1])}
      srcSet={image.widths.map((w) => `${src(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt ?? image.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
      className={`object-cover ${className}`}
      style={focus ? { objectPosition: focus } : undefined}
    />
  )
}
