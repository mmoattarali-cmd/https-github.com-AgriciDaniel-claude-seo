import { useState } from 'react'
import { getCities, provinces } from '@/data/pakistan'
import { checkoutFields, type DeliveryDetails, type DeliveryErrors } from '@/lib/checkout'
import { SelectField, TextArea, TextField } from '@/components/ui/FormFields'

const OTHER = 'other'
const field = Object.fromEntries(checkoutFields.map((f) => [f.name, f])) as Record<
  keyof DeliveryDetails,
  (typeof checkoutFields)[number]
>

/** Name, phone and address. Cities follow the chosen province, and any other town can be typed in. */
export function DeliveryFields({
  details,
  errors,
  onChange,
}: {
  details: DeliveryDetails
  errors: DeliveryErrors
  onChange: (changes: Partial<DeliveryDetails>) => void
}) {
  const cities = getCities(details.province)
  const [typing, setTyping] = useState(false)
  // A saved draft can hold a town that is not in the list.
  const otherCity = typing || (details.city !== '' && !cities.includes(details.city))

  const bind = (name: keyof DeliveryDetails) => ({
    ...field[name],
    value: details[name],
    error: errors[name],
    onChange: (value: string) => onChange({ [name]: value }),
  })

  return (
    <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
      <TextField {...bind('fullName')} maxLength={100} className="sm:col-span-2" />
      <TextField {...bind('mobile')} type="tel" hint="For example 03XX XXXXXXX" maxLength={20} />
      <TextField {...bind('email')} type="email" maxLength={200} />

      <SelectField
        {...bind('province')}
        onChange={(province) => {
          setTyping(false)
          onChange({ province, city: '' })
        }}
      >
        <option value="">Choose a province</option>
        {provinces.map((p) => (
          <option key={p.name}>{p.name}</option>
        ))}
      </SelectField>
      <div>
        <SelectField
          {...bind('city')}
          name={otherCity ? 'cityChoice' : 'city'}
          error={otherCity || !details.province ? undefined : errors.city}
          hint={details.province ? undefined : 'Choose your province first'}
          disabled={!details.province}
          value={otherCity ? OTHER : details.city}
          onChange={(city) => {
            setTyping(city === OTHER)
            onChange({ city: city === OTHER ? '' : city })
          }}
        >
          <option value="">Choose a city</option>
          {cities.map((c) => (
            <option key={c}>{c}</option>
          ))}
          <option value={OTHER}>My city is not listed</option>
        </SelectField>
        {otherCity && <TextField {...bind('city')} label="City or town name" maxLength={80} className="mt-4" />}
      </div>

      <TextField {...bind('area')} hint="Neighbourhood, sector or phase" maxLength={100} />
      <TextField {...bind('postalCode')} inputMode="numeric" maxLength={5} />
      <TextArea {...bind('address')} hint="House or flat number, street and a nearby landmark" maxLength={300} className="sm:col-span-2" />
      <TextArea {...bind('notes')} maxLength={500} className="sm:col-span-2" />
    </div>
  )
}
