'use client'

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import type { CartState, CartAction, CartItem, Product, ProductSize } from '@/types'
import toast from 'react-hot-toast'

const PROMO_CODES: Record<string, number> = {
  FRESH10: 10,
  JUICE20: 20,
  WELCOME15: 15,
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(
        (i) => i.product.id === action.product.id && i.selectedSize.id === action.size.id
      )
      if (existingIndex >= 0) {
        const updated = [...state.items]
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        }
        return { ...state, items: updated }
      }
      return {
        ...state,
        items: [...state.items, { product: action.product, quantity: 1, selectedSize: action.size }],
      }
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          (i) => !(i.product.id === action.productId && i.selectedSize.id === action.sizeId)
        ),
      }
    case 'UPDATE_QUANTITY': {
      if (action.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (i) => !(i.product.id === action.productId && i.selectedSize.id === action.sizeId)
          ),
        }
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === action.productId && i.selectedSize.id === action.sizeId
            ? { ...i, quantity: action.quantity }
            : i
        ),
      }
    }
    case 'CLEAR_CART':
      return { items: [], promoCode: null, discount: 0 }
    case 'APPLY_PROMO':
      return { ...state, promoCode: action.code, discount: action.discount }
    case 'REMOVE_PROMO':
      return { ...state, promoCode: null, discount: 0 }
    default:
      return state
  }
}

interface CartContextValue {
  state: CartState
  addItem: (product: Product, size: ProductSize) => void
  removeItem: (productId: string, sizeId: string) => void
  updateQuantity: (productId: string, sizeId: string, quantity: number) => void
  setItemQuantity: (product: Product, size: ProductSize, quantity: number) => void
  clearCart: () => void
  applyPromo: (code: string) => boolean
  removePromo: () => void
  getTotalItems: () => number
  getSubtotal: () => number
  getDiscount: () => number
  getTotal: () => number
  isInCart: (productId: string) => boolean
}

const CartContext = createContext<CartContextValue | null>(null)

const STORAGE_KEY = 'juice-store-cart'

function loadFromStorage(): CartState {
  if (typeof window === 'undefined') return { items: [], promoCode: null, discount: 0 }
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return JSON.parse(stored)
  } catch {}
  return { items: [], promoCode: null, discount: 0 }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], promoCode: null, discount: 0 })
  const [hydrated, setHydrated] = React.useState(false)

  useEffect(() => {
    const stored = loadFromStorage()
    if (stored.items.length > 0) {
      stored.items.forEach((item: CartItem) => {
        for (let i = 0; i < item.quantity; i++) {
          dispatch({ type: 'ADD_ITEM', product: item.product, size: item.selectedSize })
        }
      })
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    }
  }, [state, hydrated])

  const addItem = useCallback((product: Product, size: ProductSize) => {
    dispatch({ type: 'ADD_ITEM', product, size })
    toast.success(`${product.name} added to cart!`, {
      style: { background: '#000', color: '#fff', borderRadius: '2px' },
      iconTheme: { primary: '#fff', secondary: '#000' },
    })
  }, [])

  const removeItem = useCallback((productId: string, sizeId: string) => {
    dispatch({ type: 'REMOVE_ITEM', productId, sizeId })
  }, [])

  const updateQuantity = useCallback((productId: string, sizeId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', productId, sizeId, quantity })
  }, [])

  // Silently set a product+size to a specific quantity (no toast). Used by "Order Now".
  const setItemQuantity = useCallback((product: Product, size: ProductSize, quantity: number) => {
    const existing = state.items.find(
      (i) => i.product.id === product.id && i.selectedSize.id === size.id
    )
    if (quantity <= 0) {
      if (existing) dispatch({ type: 'REMOVE_ITEM', productId: product.id, sizeId: size.id })
      return
    }
    if (existing) {
      dispatch({ type: 'UPDATE_QUANTITY', productId: product.id, sizeId: size.id, quantity })
    } else {
      dispatch({ type: 'ADD_ITEM', product, size })
      if (quantity > 1) {
        dispatch({ type: 'UPDATE_QUANTITY', productId: product.id, sizeId: size.id, quantity })
      }
    }
  }, [state.items])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' })
  }, [])

  const applyPromo = useCallback((code: string): boolean => {
    const discount = PROMO_CODES[code.toUpperCase()]
    if (discount) {
      dispatch({ type: 'APPLY_PROMO', code: code.toUpperCase(), discount })
      toast.success(`Promo code applied! ${discount}% off`, {
        style: { background: '#000', color: '#fff' },
      })
      return true
    }
    toast.error('Invalid promo code', {
      style: { background: '#000', color: '#fff' },
    })
    return false
  }, [])

  const removePromo = useCallback(() => {
    dispatch({ type: 'REMOVE_PROMO' })
  }, [])

  const getTotalItems = useCallback(() =>
    state.items.reduce((sum, i) => sum + i.quantity, 0), [state.items])

  const getSubtotal = useCallback(() =>
    state.items.reduce((sum, i) => sum + i.selectedSize.price * i.quantity, 0), [state.items])

  const getDiscount = useCallback(() => {
    const subtotal = state.items.reduce((sum, i) => sum + i.selectedSize.price * i.quantity, 0)
    return (subtotal * state.discount) / 100
  }, [state.items, state.discount])

  const getTotal = useCallback(() => {
    const subtotal = state.items.reduce((sum, i) => sum + i.selectedSize.price * i.quantity, 0)
    const discount = (subtotal * state.discount) / 100
    const tax = (subtotal - discount) * 0.1
    return subtotal - discount + tax
  }, [state.items, state.discount])

  const isInCart = useCallback((productId: string) =>
    state.items.some((i) => i.product.id === productId), [state.items])

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        setItemQuantity,
        clearCart,
        applyPromo,
        removePromo,
        getTotalItems,
        getSubtotal,
        getDiscount,
        getTotal,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
