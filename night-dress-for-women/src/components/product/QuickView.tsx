import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Button } from '@/components/ui/Button'
import { PendingNote } from '@/components/ui/PendingNote'
import { Sheet, SheetClose } from '@/components/ui/Sheet'
import { routes } from '@/config/routes'
import { site } from '@/config/site'
import type { Product } from '@/data/types'
import { getCategory, getStock, isSoldOut } from '@/lib/catalog'
import { maxQuantity } from '@/store/cart-reducer'
import { useShop } from '@/store/shop'
import { ColorSelector } from './ColorSelector'
import { ProductGallery } from './ProductGallery'
import { ProductPrice } from './ProductPrice'
import { QuantitySelector } from './QuantitySelector'
import { SizeSelector } from './SizeSelector'

export function QuickView() {
  const { quickView, closeQuickView } = useShop()
  // Keep the last product on screen while the sheet slides away.
  const [last, setLast] = useState(quickView)
  // Counts openings, so reopening a product starts with nothing chosen.
  const [openings, setOpenings] = useState(0)
  if (quickView && quickView !== last) {
    setLast(quickView)
    setOpenings(openings + 1)
  }

  return (
    <Sheet
      open={quickView !== null}
      onClose={closeQuickView}
      side="center"
      label={last ? `Quick view: ${last.product.name}` : 'Quick view'}
    >
      {last && (
        <QuickViewBody
          key={openings}
          product={last.product}
          initialColorId={last.colorId}
          onClose={closeQuickView}
        />
      )}
    </Sheet>
  )
}

function QuickViewBody({
  product,
  initialColorId,
  onClose,
}: {
  product: Product
  initialColorId: string
  onClose: () => void
}) {
  const { add, setCartOpen } = useShop()
  const navigate = useNavigate()
  const [colorId, setColorId] = useState(initialColorId)
  const [size, setSize] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [missingSize, setMissingSize] = useState(false)
  const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0]
  const soldOut = isSoldOut(color)
  const max = size ? maxQuantity(getStock(color, size)) : undefined

  /** Colours can come in different sizes, so a size only carries over when it can be bought. */
  function chooseColor(id: string) {
    const next = product.colors.find((c) => c.id === id)
    setColorId(id)
    if (size && getStock(next, size) === 0) {
      setSize(null)
      setQuantity(1)
    }
  }

  function addToCart() {
    if (!size) {
      setMissingSize(true)
      return false
    }
    add({ productId: product.id, colorId, size }, quantity)
    return true
  }

  function buyNow() {
    // Until checkout opens, this stops at the cart, which explains why.
    if (addToCart() && site.features.checkout) {
      setCartOpen(false)
      navigate(routes.checkout)
    }
  }

  return (
    <div className="relative md:grid md:grid-cols-2">
      <SheetClose onClose={onClose} className="absolute top-3 right-3 z-10 bg-ivory" />
      <ProductGallery key={color.id} images={color.images} sizes="(min-width: 768px) 480px, 100vw" />

      <div className="flex flex-col px-6 pt-7 pb-8 md:px-10 md:pt-14">
        <p className="text-sm text-muted-deep">{getCategory(product.category)?.name}</p>
        <h2 className="font-display mt-1 text-3xl">{product.name}</h2>
        <ProductPrice product={product} className="mt-3 text-lg" />
        <p className="mt-4 leading-relaxed text-muted-deep">{product.description}</p>

        <div className="mt-5">
          <p className="text-sm font-medium">
            Colour: <span className="font-normal">{color.name}</span>
          </p>
          <div className="mt-1 -ml-1.5">
            <ColorSelector colors={product.colors} value={colorId} onChange={chooseColor} productName={product.name} />
          </div>
        </div>

        <div className="mt-5">
          <SizeSelector
            sizes={color.sizes}
            value={size}
            invalid={missingSize}
            onChange={(s) => {
              setSize(s)
              setQuantity((q) => Math.min(q, maxQuantity(getStock(color, s))))
              setMissingSize(false)
            }}
          />
        </div>

        <div className="mt-4 grid grid-cols-[auto_1fr] gap-3">
          <QuantitySelector value={quantity} onChange={setQuantity} label={product.name} max={max} />
          <Button className="px-4!" disabled={soldOut} onClick={addToCart}>
            {soldOut ? 'Sold Out' : 'Add to Cart'}
          </Button>
          <Button variant="outline" className="col-span-2" disabled={soldOut} onClick={buyNow}>
            Buy Now
          </Button>
        </div>

        {product.isSample && (
          <PendingNote className="mt-7">
            this is a sample product. Its name, price, sizes and stock stand in for your real catalogue.
          </PendingNote>
        )}

        <p className="mt-7 md:mt-auto md:pt-7">
          <Link to={routes.product(product.slug)} onClick={onClose} className="link-line text-rosewood">
            View Full Details
          </Link>
        </p>
      </div>
    </div>
  )
}
