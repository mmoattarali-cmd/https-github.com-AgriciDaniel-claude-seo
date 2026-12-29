import { Link } from 'react-router'
import { NewsletterForm } from '@/components/ui/NewsletterForm'
import { mainNav, routes, supportNav } from '@/config/routes'
import { site } from '@/config/site'
import { getCategories } from '@/lib/catalog'
import { getContactDetails } from '@/lib/contact'
import { Logo } from './Logo'

function LinkColumn({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-display text-lg">{title}</h2>
      <ul className="mt-4 space-y-1">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              className="inline-block py-1.5 text-[0.9375rem] text-blush/85 transition-colors hover:text-ivory hover:underline underline-offset-4"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Footer() {
  return (
    <footer className="on-dark bg-espresso text-ivory">
      <div className="shell grid gap-x-10 gap-y-12 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1.1fr_1.2fr] lg:pt-24">
        <div className="sm:col-span-2 lg:col-span-1 lg:pr-10">
          <Logo />
          <p className="mt-6 max-w-[38ch] text-[0.9375rem] leading-relaxed text-blush/85">
            Women’s sleepwear, online in Pakistan, for evenings that are slow, soft and a little bit beautiful.
          </p>
          <div className="mt-8 max-w-sm">
            <NewsletterForm tone="dark" label="Email updates" />
          </div>
        </div>
        <LinkColumn title="Quick Links" links={mainNav} />
        <LinkColumn
          title="Shop Categories"
          links={getCategories().map((c) => ({ label: c.name, to: routes.category(c.slug) }))}
        />
        <LinkColumn title="Customer Support" links={supportNav} />
      </div>

      <div className="shell">
        <div className="grid gap-8 border-t border-blush/20 py-8 text-sm text-blush/85 md:grid-cols-2">
          <dl className="space-y-1.5">
            {getContactDetails().map((c) => (
              <div key={c.label} className="flex gap-2">
                <dt>{c.label}:</dt>
                <dd>
                  {c.value && c.href ? (
                    <a href={c.href} className="underline-offset-4 transition-colors hover:text-ivory hover:underline">
                      {c.value}
                    </a>
                  ) : (
                    (c.value ?? 'to be added')
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 md:justify-end" aria-label="Social media">
            {site.social.map((s) => (
              <li key={s.name}>
                {s.url ? (
                  <a href={s.url} rel="noopener" className="transition-colors hover:text-ivory hover:underline underline-offset-4">
                    {s.name}
                  </a>
                ) : (
                  <span>{s.name}: link to be added</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t border-blush/20 py-6 text-sm text-blush/85">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
