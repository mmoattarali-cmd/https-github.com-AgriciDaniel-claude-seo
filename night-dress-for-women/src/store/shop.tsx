import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { Product } from '@/data/types'
import { getProductById, getStock } from '@/lib/catalog'
import { cartReducer, countItems, parseSavedCart, type CartLine, type CartVariant } from './cart-reducer'

const STORAGE_KEY = 'night-dress-cart'

interface ShopState {
  /** False until the saved cart has been read. */
  ready: boolean
  lines: CartLine[]
  itemCount: number
  subtotal: number
  add: (variant: CartVariant, quantity?: number) => void
  setQuantity: (variant: CartVariant, quantity: number) => void
  remove: (variant: CartVariant) => void
  clear: () => void

  cartOpen: boolean
  setCartOpen: (open: boolean) => void

  quickView: { product: Product; colorId: string } | null
  openQuickView: (product: Product, colorId?: string) => void
  closeQuickView: () => void
}

const ShopContext = createContext<ShopState | null>(null)

export const stockOf = (v: CartVariant) =>
  getStock(getProductById(v.productId)?.colors.find((c) => c.id === v.colorId), v.size)

/** Cart contents, cart drawer and quick view, shared by every page. */
export function ShopProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, [])
  const [cartOpen, setCartOpen] = useState(false)
  const [quickView, setQuickView] = useState<ShopState['quickView']>(null)
  const [ready, setReady] = useState(false)
  const restored = useRef(false)

  // Read the saved cart after the first render so server and browser HTML match.
  useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem(STORAGE_KEY)
    } catch {
      // Storage is blocked: the cart simply lasts for this visit.
    }
    dispatch({ type: 'restore', lines: parseSavedCart(saved, stockOf) })
    setReady(true)
  }, [])

  useEffect(() => {
    // Skip the first run, which would overwrite the saved cart with an empty one.
    if (!restored.current) {
      restored.current = true
      return
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      // Storage is blocked or full.
    }
  }, [lines])

  const add = useCallback((variant: CartVariant, quantity = 1) => {
    dispatch({ type: 'add', variant, quantity, stock: stockOf(variant) })
    setQuickView(null)
    setCartOpen(true)
  }, [])

  const value = useMemo<ShopState>(
    () => ({
      ready,
      lines,
      itemCount: countItems(lines),
      subtotal: lines.reduce((sum, l) => sum + (getProductById(l.productId)?.price ?? 0) * l.quantity, 0),
      add,
      setQuantity: (variant, quantity) => dispatch({ type: 'setQuantity', variant, quantity, stock: stockOf(variant) }),
      remove: (variant) => dispatch({ type: 'remove', variant }),
      clear: () => dispatch({ type: 'restore', lines: [] }),
      cartOpen,
      setCartOpen,
      quickView,
      openQuickView: (product, colorId) =>
        setQuickView({ product, colorId: colorId ?? product.colors[0].id }),
      closeQuickView: () => setQuickView(null),
    }),
    [ready, lines, add, cartOpen, quickView],
  )

  return <ShopContext value={value}>{children}</ShopContext>
}

export function useShop() {
  const shop = use(ShopContext)
  if (!shop) throw new Error('useShop must be used inside <ShopProvider>')
  return shop
}
