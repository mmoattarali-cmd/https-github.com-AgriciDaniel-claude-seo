import { Link } from 'react-router'
import { routes } from '@/config/routes'
import { site } from '@/config/site'

/** Typographic wordmark: the name on one line, "for women" tucked under it like a sewn-in label. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link
      to={routes.home}
      aria-label={`${site.name}, home`}
      className={`inline-flex flex-col items-end leading-none ${className}`}
    >
      <span className="font-display text-[1.625rem] tracking-[-0.015em] sm:text-[1.75rem]">Night Dress</span>
      <span className="mt-1 flex w-full items-center gap-2 text-[0.8125rem]">
        <span className="h-px flex-1 bg-current opacity-40" />
        for Women
      </span>
    </Link>
  )
}
