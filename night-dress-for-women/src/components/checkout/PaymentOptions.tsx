import type { PaymentMethod, PaymentMethodId } from '@/config/commerce'

export function PaymentOptions({
  methods,
  value,
  error,
  onChange,
}: {
  methods: PaymentMethod[]
  value: PaymentMethodId | null
  error?: string
  onChange: (id: PaymentMethodId) => void
}) {
  return (
    <fieldset aria-describedby="payment-error">
      <legend className="font-display text-2xl">Payment</legend>
      <div className={`mt-5 divide-y divide-rose rounded-[3px] border ${error ? 'border-error' : 'border-muted'}`}>
        {methods.map((m) => (
          <label key={m.id} className="flex gap-3.5 px-4 py-4 transition-colors hover:bg-blush/40 has-checked:bg-blush/70">
            <input
              type="radio"
              name="payment"
              value={m.id}
              checked={value === m.id}
              aria-invalid={!!error}
              onChange={() => onChange(m.id)}
              className="mt-0.5 size-5 shrink-0 accent-rosewood"
            />
            <span>
              {m.name}
              {value === m.id && <span className="mt-1 block text-sm text-muted-deep">{m.help}</span>}
            </span>
          </label>
        ))}
      </div>
      <p id="payment-error" className="mt-2 text-sm text-error empty:hidden">
        {error}
      </p>
    </fieldset>
  )
}
