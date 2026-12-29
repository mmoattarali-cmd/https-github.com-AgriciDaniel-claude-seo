import { Icon, type IconName } from '@/components/ui/Icon'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { assurances } from '@/config/commerce'

const reasons: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'sleepMask',
    title: 'Comfort-Focused Styles',
    text: 'Nightwear selected with everyday comfort and ease in mind.',
  },
  {
    icon: 'hanger',
    title: 'Elegant Designs',
    text: 'Styles that bring a touch of elegance to your nighttime wardrobe.',
  },
  {
    icon: 'bag',
    title: 'Easy Shopping',
    text: 'A simple and convenient online shopping experience.',
  },
  {
    icon: 'message',
    title: 'Customer Support',
    text: 'Assistance when you need help with your order or shopping experience.',
  },
]

export function WhyShop() {
  return (
    <section aria-labelledby="why-title" className="section">
      <div className="shell grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <SectionHeading id="why-title" title="Little Things That Make Shopping Better." />
        <ul className="grid gap-x-14 gap-y-11 sm:grid-cols-2 lg:pt-2">
          {reasons.map((reason) => (
            <li key={reason.title}>
              <Icon name={reason.icon} size={36} strokeWidth={1} className="text-rosewood" />
              <h3 className="font-display mt-4 text-[1.375rem]">{reason.title}</h3>
              <p className="mt-2 max-w-[34ch] leading-relaxed text-muted-deep">{reason.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <Assurances />
    </section>
  )
}

/** Payment, delivery and returns at a glance. Each line waits for the real policy. */
function Assurances() {
  return (
    <div className="shell mt-16 lg:mt-24">
      <dl className="grid border-y border-rose max-lg:divide-y max-lg:divide-rose/60 lg:grid-cols-5 lg:divide-x lg:divide-rose/60 lg:py-7">
        {assurances.map((item) => (
          <div
            key={item.title}
            className="max-lg:flex max-lg:items-baseline max-lg:justify-between max-lg:gap-6 max-lg:py-4 lg:px-6 lg:first:pl-0 lg:last:pr-0"
          >
            <dt className="font-medium">{item.title}</dt>
            <dd className="text-sm leading-relaxed text-muted-deep max-lg:text-right lg:mt-1.5">
              {item.text ?? 'Details to be added'}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
