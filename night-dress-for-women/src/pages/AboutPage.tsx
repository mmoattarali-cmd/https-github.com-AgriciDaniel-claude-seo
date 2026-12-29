import { Link } from 'react-router'
import { CtaPanel } from '@/components/ui/CtaPanel'
import { PendingNote } from '@/components/ui/PendingNote'
import { Photo } from '@/components/ui/Photo'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/config/routes'
import { site } from '@/config/site'
import type { ImageKey } from '@/data/images.generated'

/** One evening, in order. Each part leads to the category made for it. */
const evening: {
  title: string
  text: string
  image: ImageKey
  link: string
  category: string
  /** Each photo sits a little lower than the one before it. */
  step: string
}[] = [
  {
    title: 'Home at Last',
    text: 'Shoes off, something soft on. Lounge wear is for the hours between the front door and bedtime.',
    image: 'lounge-blue-1',
    link: 'Lounge Wear',
    category: 'lounge-wear',
    step: '',
  },
  {
    title: 'Winding Down',
    text: 'A warm shower, a cup of chai, a little quiet. A robe makes even ten minutes feel like time off.',
    image: 'robe-bronze-1',
    link: 'Robes',
    category: 'robes',
    step: 'md:mt-16 lg:mt-24',
  },
  {
    title: 'Lights Out',
    text: 'The last thing you put on should be the most comfortable. Night suits and gowns take it from here.',
    image: 'social-2',
    link: 'Night Suits',
    category: 'night-suits',
    step: 'md:mt-32 lg:mt-48',
  },
]

const questions = [
  {
    title: 'Is it comfortable?',
    text: 'Comfort comes first. If it does not look easy to sit, stretch and sleep in, it is not for us.',
  },
  {
    title: 'Is it lovely to look at?',
    text: 'A neat collar, a soft colour, a line of piping. Small details make an ordinary evening feel special.',
  },
  {
    title: 'Is it easy to choose?',
    text: 'Clear photos, prices in rupees, and sizes and colours you can check before you add anything to your cart.',
  },
]

export function AboutPage() {
  return (
    <>
      <section className="shell pt-10 pb-20 lg:pt-16 lg:pb-32">
        <h1 className="font-display text-display max-w-[17ch]">Feeling Comfortable Should Also Feel Beautiful.</h1>
        <div className="mt-10 grid gap-x-16 gap-y-9 lg:mt-14 lg:grid-cols-[7fr_4fr] lg:items-end">
          <Photo
            name="cat-night-gowns"
            sizes="(min-width: 1440px) 780px, (min-width: 1024px) 58vw, 90vw"
            className="pocket aspect-[3/2] w-full"
            priority
          />
          <div className="lg:pb-4">
            <p className="text-lede">
              That is the simple idea behind {site.name}. We bring together night suits, satin sets, night dresses,
              robes and lounge wear for women in {site.country}.
            </p>
            <p className="mt-5 leading-relaxed text-muted-deep">
              Most of us save our nicest clothes for other people. We think the hours you keep for yourself deserve
              something nice too.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="evening-title" className="section bg-blush">
        <div className="shell">
          <SectionHeading id="evening-title" title="One Evening, Start to Finish." />
          <ol className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3 lg:gap-x-12">
            {evening.map((part) => (
              <li key={part.title} className={part.step}>
                <Photo
                  name={part.image}
                  alt=""
                  sizes="(min-width: 1440px) 400px, (min-width: 768px) 30vw, 90vw"
                  className="pocket aspect-[4/5] w-full"
                />
                <h3 className="font-display mt-6 text-2xl">{part.title}</h3>
                <p className="mt-3 max-w-[38ch] leading-relaxed text-espresso/85">{part.text}</p>
                <p className="mt-4">
                  <Link to={routes.category(part.category)} className="link-line text-rosewood">
                    Shop {part.link}
                  </Link>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="choose-title" className="section">
        <div className="shell grid gap-x-20 gap-y-12 lg:grid-cols-[5fr_7fr]">
          <Photo
            name="suit-sage-2"
            sizes="(min-width: 1024px) 38vw, 90vw"
            focus="50% 70%"
            className="pocket aspect-[4/5] w-full max-lg:aspect-[5/4]"
          />
          <div className="lg:self-center">
            <SectionHeading id="choose-title" title="What We Ask of Every Style." />
            <dl className="mt-9 divide-y divide-rose border-y border-rose lg:mt-12">
              {questions.map((q) => (
                <div key={q.title} className="grid gap-x-8 gap-y-2 py-6 xl:grid-cols-[15rem_1fr]">
                  <dt className="font-display text-[1.375rem] leading-snug">{q.title}</dt>
                  <dd className="max-w-[48ch] leading-relaxed text-muted-deep">{q.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {(site.story || site.demoCatalogue) && (
        <section aria-labelledby="story-title" className="shell pb-24 lg:pb-36">
          <div className="grid gap-x-20 gap-y-6 border-t border-rose pt-14 lg:grid-cols-[5fr_7fr] lg:pt-20">
            <SectionHeading id="story-title" title="The People Behind It." />
            <div className="max-w-[60ch] space-y-5 lg:pt-2">
              {site.story ? (
                site.story.map((paragraph) => (
                  <p key={paragraph} className="text-lede">
                    {paragraph}
                  </p>
                ))
              ) : (
                <PendingNote>
                  your own story goes here. Who started the shop, where you are based and why you chose nightwear, in two
                  or three short paragraphs.
                </PendingNote>
              )}
            </div>
          </div>
        </section>
      )}

      <CtaPanel
        id="closing-title"
        title="Find Something Lovely to Come Home To."
        action={{ label: 'Browse the Shop', to: routes.shop }}
        background="satin"
      >
        Have a question first?{' '}
        <Link to={routes.contact} className="link-line text-rosewood">
          Contact us
        </Link>
      </CtaPanel>
    </>
  )
}
