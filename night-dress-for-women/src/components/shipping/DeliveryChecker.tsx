import { useState } from 'react'
import { SelectField } from '@/components/ui/FormFields'
import { site } from '@/config/site'
import { getCities, provinces } from '@/data/pakistan'
import { getDeliveryRate } from '@/lib/checkout'
import { formatPrice } from '@/lib/money'
import { PendingNote } from '@/components/ui/PendingNote'

const OTHER = 'other'

/** Shows what delivery to a city costs, from the same rates that checkout uses. */
export function DeliveryChecker() {
  const [province, setProvince] = useState('')
  const [city, setCity] = useState('')
  const listed = city !== '' && city !== OTHER
  const place = listed ? city : city === OTHER ? `your town in ${province}` : null
  const { charge, estimate } = getDeliveryRate(listed ? city : '')

  return (
    <div className="pocket grid gap-x-14 gap-y-10 bg-blush px-6 pt-9 pb-11 sm:px-10 lg:grid-cols-2 lg:px-14 lg:pt-14 lg:pb-16">
      <div className="grid content-start gap-5">
        <SelectField
          label="Province"
          required
          name="province"
          value={province}
          onChange={(value) => {
            setProvince(value)
            setCity('')
          }}
        >
          <option value="">Choose a province</option>
          {provinces.map((p) => (
            <option key={p.name}>{p.name}</option>
          ))}
        </SelectField>
        <SelectField
          label="City"
          required
          name="city"
          value={city}
          disabled={!province}
          hint={province ? undefined : 'Choose your province first'}
          onChange={setCity}
        >
          <option value="">Choose a city</option>
          {getCities(province).map((c) => (
            <option key={c}>{c}</option>
          ))}
          <option value={OTHER}>My city is not listed</option>
        </SelectField>
      </div>

      <div role="status" className="lg:border-l lg:border-rose lg:pl-14">
        {place ? (
          <>
            <p className="text-muted-deep">Delivery to {place}</p>
            <p className="font-display text-title mt-2">
              {charge === null ? 'Not Set Yet' : charge === 0 ? 'Free' : formatPrice(charge)}
            </p>
            {estimate && <p className="mt-3">Estimated delivery: {estimate}</p>}
            {site.demoCatalogue && (charge === null || !estimate) && (
              <PendingNote className="mt-5">
                {[charge === null && 'your delivery charge', !estimate && 'your usual delivery time'].filter(Boolean).join(' and ')}{' '}
                will appear here.
              </PendingNote>
            )}
          </>
        ) : (
          <p className="font-display max-w-[18ch] text-2xl leading-snug text-rosewood">
            Pick your city to see the delivery charge.
          </p>
        )}
      </div>
    </div>
  )
}
