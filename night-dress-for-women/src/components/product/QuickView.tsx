import { useState } from 'react'
import { Link } from 'react-router'
import { PendingNote } from '@/components/ui/PendingNote'
import { Sheet, SheetClose } from '@/components/ui/Sheet'
import { routes } from '@/config/routes'
import type { Product } from '@/data/types'
import { getCategory } from '@/lib/catalog'
import { useShop } from '@/store/shop'
import { BuyForm } from './BuyForm'
import { ProductGallery } from './ProductGallery'
import { ProductPrice } from './ProductPrice'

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
  const [colorId, setColorId] = useState(initialColorId)
  const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0]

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
          <BuyForm product={product} color={color} onColorChange={setColorId} />
        </div>

        {product.isSample && (
          <PendingNote className="mt-7">
            this is a sample product. Its name, price, sizes and stock stand in for your real catalogue.
          </PendingNote>
        )}

        <p className="mt-7 md:mt-auto md:pt-7">
          <Link to={routes.product(product.slug, color === product.colors[0] ? undefined : color.id)} onClick={onClose} className="link-line text-rosewood">
            View Full Details
          </Link>
        </p>
      </div>
    </div>
  )
}
