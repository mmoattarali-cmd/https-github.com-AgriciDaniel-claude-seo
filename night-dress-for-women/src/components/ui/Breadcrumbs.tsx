import { Link, useLocation } from 'react-router'
import { getBreadcrumbs } from '@/lib/seo'

export function Breadcrumbs({ className = '' }: { className?: string }) {
  const trail = getBreadcrumbs(useLocation().pathname)
  return (
    <nav aria-label="Breadcrumb" className={`text-sm text-muted-deep ${className}`}>
      <ol className="flex flex-wrap gap-x-2">
        {trail.map((crumb, i) => (
          <li key={crumb.to} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === trail.length - 1 ? (
              <span aria-current="page" className="text-espresso">
                {crumb.label}
              </span>
            ) : (
              <Link to={crumb.to} className="-my-2 py-2 underline-offset-4 hover:text-rosewood hover:underline">
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
