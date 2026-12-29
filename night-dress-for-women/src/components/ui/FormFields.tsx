import { useId, type InputHTMLAttributes, type ReactNode } from 'react'

const box =
  'mt-1.5 block w-full rounded-[3px] border bg-transparent px-3.5 text-base transition-colors hover:border-rosewood disabled:cursor-not-allowed disabled:opacity-55'
const border = (error?: string) => (error ? 'border-error' : 'border-muted')

interface FieldProps {
  label: string
  required: boolean
  hint?: string
  error?: string
  className?: string
}

/** Label, hint and error around one control. The control receives the ids that tie them together. */
function Field({
  label,
  required,
  hint,
  error,
  className = '',
  children,
}: FieldProps & {
  children: (ids: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string; 'aria-required': boolean }) => ReactNode
}) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {!required && <span className="font-normal text-muted-deep"> (optional)</span>}
      </label>
      {children({
        id,
        'aria-invalid': !!error,
        'aria-describedby': error || hint ? `${id}-note` : undefined,
        'aria-required': required,
      })}
      {(error || hint) && (
        <p id={`${id}-note`} className={`mt-1.5 text-sm ${error ? 'text-error' : 'text-muted-deep'}`}>
          {error ?? hint}
        </p>
      )}
    </div>
  )
}

export function TextField({
  label,
  required,
  hint,
  error,
  className,
  onChange,
  ...input
}: FieldProps & { onChange: (value: string) => void } & Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'required'>) {
  return (
    <Field {...{ label, required, hint, error, className }}>
      {(ids) => (
        <input {...ids} {...input} onChange={(e) => onChange(e.target.value)} className={`${box} ${border(error)} h-12`} />
      )}
    </Field>
  )
}

export function TextArea({
  label,
  required,
  hint,
  error,
  className,
  name,
  value,
  autoComplete,
  maxLength,
  rows = 3,
  onChange,
}: FieldProps & { name: string; value: string; autoComplete?: string; maxLength?: number; rows?: number; onChange: (value: string) => void }) {
  return (
    <Field {...{ label, required, hint, error, className }}>
      {(ids) => (
        <textarea
          {...ids}
          {...{ name, value, autoComplete, maxLength, rows }}
          onChange={(e) => onChange(e.target.value)}
          className={`${box} ${border(error)} resize-y py-2.5`}
        />
      )}
    </Field>
  )
}

export function SelectField({
  label,
  required,
  hint,
  error,
  className,
  name,
  value,
  autoComplete,
  disabled,
  onChange,
  children,
}: FieldProps & {
  name: string
  value: string
  autoComplete?: string
  disabled?: boolean
  onChange: (value: string) => void
  children: ReactNode
}) {
  return (
    <Field {...{ label, required, hint, error, className }}>
      {(ids) => (
        <select
          {...ids}
          {...{ name, value, autoComplete, disabled }}
          onChange={(e) => onChange(e.target.value)}
          className={`${box} ${border(error)} h-12`}
        >
          {children}
        </select>
      )}
    </Field>
  )
}
