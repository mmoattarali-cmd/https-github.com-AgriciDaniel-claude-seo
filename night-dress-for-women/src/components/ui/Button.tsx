import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'

const variants = {
  solid: 'bg-rosewood text-ivory hover:bg-espresso',
  outline: 'border border-rosewood/50 text-rosewood hover:border-rosewood',
}

const base =
  'piped inline-flex min-h-13 items-center justify-center rounded-[3px] px-9 py-3 text-[0.9375rem] font-medium transition-colors duration-300 disabled:opacity-55'

type Variant = keyof typeof variants

export function Button({
  variant = 'solid',
  className = '',
  type = 'button',
  ...rest
}: { variant?: Variant } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={`${base} ${variants[variant]} ${className}`} {...rest} />
}

export function ButtonLink({
  to,
  variant = 'solid',
  className = '',
  children,
}: {
  to: string
  variant?: Variant
  className?: string
  children: ReactNode
}) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  )
}
