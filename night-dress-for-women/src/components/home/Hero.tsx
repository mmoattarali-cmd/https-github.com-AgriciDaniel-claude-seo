import { ButtonLink } from '@/components/ui/Button'
import { Photo } from '@/components/ui/Photo'
import { routes } from '@/config/routes'

/**
 * The brand's signature: the text panel is cut like the front of a piped
 * night suit, and its notched collar folds open onto the photograph.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden lg:h-[clamp(36rem,calc(100svh-7.75rem),54rem)]"
    >
      <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:left-[52%] min-[2100px]:left-[58%]">
        <Photo
          name="hero"
          priority
          sizes="(min-width: 1024px) 48vw, 100vw"
          focus="62% 16%"
          className="h-[56svh] min-h-88 w-full lg:h-full"
        />
        <NecklineMobile />
      </div>

      <CollarDesktop />

      <div className="shell relative max-lg:pt-5 max-lg:pb-14 lg:flex lg:h-full lg:items-center">
        <div className="lg:w-[41%]">
          <h1 id="hero-title" className="font-display text-hero">
            Comfort Looks Beautiful on You.
          </h1>
          <p className="text-lede mt-6 max-w-[38ch] text-muted-deep">
            Discover elegant nightwear designed to make your everyday moments of rest feel a little more
            special.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <ButtonLink to={routes.shop}>Shop Collection</ButtonLink>
            <a href="#categories" className="link-line font-medium text-rosewood">
              Explore Nightwear
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Garment front, notched collar and piping, drawn in a 1000 x 800 field that stretches with the hero. */
function CollarDesktop() {
  const lapel = 'M722 0 C714 74 700 138 682 192 L752 222 L668 262 C726 432 826 590 953 716'
  const frontEdge = 'M838 0 C878 250 914 480 953 716 L966 800'
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 800"
      preserveAspectRatio="none"
      className="absolute inset-y-0 left-0 h-full w-[66%] min-[2100px]:w-[71%] max-lg:hidden"
    >
      <path d="M0 0 H838 C878 250 914 480 953 716 L966 800 H0 Z" className="fill-ivory" />
      <path
        d={`${lapel} C914 480 878 250 838 0 Z`}
        className="fill-blush"
        style={{ filter: 'drop-shadow(-3px 6px 10px rgb(112 75 80 / 0.16))' }}
      />
      <g className="fill-none stroke-rosewood" strokeWidth={3} strokeLinejoin="round">
        <path d={lapel} pathLength={1} className="sew" vectorEffect="non-scaling-stroke" />
        <path d={frontEdge} pathLength={1} className="sew" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  )
}

/** On phones the same garment meets the photo from below, as a soft V neckline. */
function NecklineMobile() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 390 110"
      preserveAspectRatio="none"
      className="absolute inset-x-0 -bottom-px h-26 w-full lg:hidden"
    >
      <path d="M0 4 C70 40 140 78 206 96 C262 80 330 42 390 4 V110 H0 Z" className="fill-ivory" />
      <path d="M390 4 C330 42 262 80 206 96" className="fill-none stroke-rosewood" strokeWidth={2.5} pathLength={1} vectorEffect="non-scaling-stroke" />
      <path d="M0 4 C70 40 140 78 206 96 L226 105" className="fill-none stroke-rosewood" strokeWidth={2.5} pathLength={1} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
