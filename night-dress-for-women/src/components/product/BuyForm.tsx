import { useEffect, useRef, useState, type RefObject } from 'react'
import { useNavigate } from 'react-router'
import { Button } from '@/components/ui/Button'
import { routes } from '@/config/routes'
import type { Product, ProductColor } from '@/data/types'
import { getStock, isOneSize, isSoldOut } from '@/lib/catalog'
import { checkoutStatus } from '@/lib/checkout'
import { formatPrice } from '@/lib/money'
import { maxQuantity } from '@/store/cart-reducer'
import { useShop } from '@/store/shop'
import { ColorSelector } from './ColorSelector'
import { QuantitySelector } from './QuantitySelector'
import { SizeSelector } from './SizeSelector'

/** Colour, size, quantity and the buy buttons. Shared by Quick View and the product page. */
export function BuyForm({
  product,
  color,
  onColorChange,
  stickyBar = false,
}: {
  product: Product
  color: ProductColor
  onColorChange: (colorId: string) => void
  /** On phones, keep a small buy bar on screen while the buttons are scrolled away. */
  stickyBar?: boolean
}) {
  const { add, setCartOpen } = useShop()
  const navigate = useNavigate()
  const sizeRef = useRef<HTMLDivElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const [chosenSize, setChosenSize] = useState<string | null>(null)
  const [wanted, setWanted] = useState(1)
  const [missingSize, setMissingSize] = useState(false)
  const barVisible = useScrolledAway(buttonsRef, stickyBar)

  const soldOut = isSoldOut(color)
  // Colours can come in different sizes, so a chosen size only counts while it can be bought.
  const pick = isOneSize(color) ? color.sizes[0]!.name : chosenSize
  const size = pick && getStock(color, pick) > 0 ? pick : null
  const max = size ? maxQuantity(getStock(color, size)) : undefined
  const quantity = max ? Math.min(wanted, max) : wanted

  function addToCart() {
    if (!size) {
      setMissingSize(true)
      sizeRef.current?.scrollIntoView({ block: 'nearest' })
      return false
    }
    add({ productId: product.id, colorId: color.id, size }, quantity)
    return true
  }

  function buyNow() {
    // While checkout is closed, this stops at the cart, which explains why.
    if (addToCart() && checkoutStatus !== 'closed') {
      setCartOpen(false)
      navigate(routes.checkout)
    }
  }

  return (
    <div>
      <p className="text-sm font-medium">
        Colour: <span className="font-normal">{color.name}</span>
      </p>
      <div className="mt-1 -ml-1.5">
        <ColorSelector colors={product.colors} value={color.id} onChange={onColorChange} productName={product.name} />
      </div>

      <div ref={sizeRef} className="mt-5 scroll-my-32">
        <SizeSelector
          sizes={color.sizes}
          value={size}
          invalid={missingSize && !size}
          onChange={(s) => {
            setChosenSize(s)
            setMissingSize(false)
          }}
        />
      </div>

      <div ref={buttonsRef} className={`${stickyBar && !barVisible ? 'buy-buttons' : ''} mt-4 grid grid-cols-[auto_1fr] gap-3`}>
        <QuantitySelector value={quantity} onChange={setWanted} label={product.name} max={max} />
        <Button className="px-4!" disabled={soldOut} onClick={addToCart}>
          {soldOut ? 'Sold Out' : 'Add to Cart'}
        </Button>
        <Button variant="outline" className="col-span-2" disabled={soldOut} onClick={buyNow}>
          Buy Now
        </Button>
      </div>

      {barVisible && (
        <div className="buy-bar fixed inset-x-0 bottom-0 z-20 flex items-center gap-4 border-t border-rose bg-ivory px-5 py-3 lg:hidden">
          <p className="min-w-0 flex-1 text-sm leading-snug">
            <span className="block truncate">{product.name}</span>
            <span className="block text-muted-deep tabular-nums">
              {formatPrice(product.price)}
              {size && `, size ${size}`}
            </span>
          </p>
          <Button className="px-6!" disabled={soldOut} onClick={addToCart}>
            {soldOut ? 'Sold Out' : size ? 'Add to Cart' : 'Choose Size'}
          </Button>
        </div>
      )}
    </div>
  )
}

function useScrolledAway(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const [away, setAway] = useState(false)
  useEffect(() => {
    if (!enabled || !ref.current) return
    const observer = new IntersectionObserver(([entry]) => setAway(!entry!.isIntersecting))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, enabled])
  return enabled && away
}
