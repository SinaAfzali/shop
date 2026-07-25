"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type { Book } from "@/types/book";
import type { CartItem } from "@/types/cart";

type CartState = {
  items: CartItem[];
  hydrated: boolean;
};

type CartAction =
  | { type: "hydrate"; items: CartItem[] }
  | { type: "add"; book: Book; quantity: number }
  | { type: "updateQuantity"; bookId: string; quantity: number }
  | { type: "remove"; bookId: string }
  | { type: "clear" };

type CartContextValue = {
  items: CartItem[];
  hydrated: boolean;
  itemCount: number;
  subtotal: number;
  addItem: (book: Book, quantity?: number) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  removeItem: (bookId: string) => void;
  clearCart: () => void;
  getItemQuantity: (bookId: string) => number;
};

const CART_STORAGE_KEY = "book-haven-cart";
const CartContext = createContext<CartContextValue | null>(null);
const initialState: CartState = { items: [], hydrated: false };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "hydrate":
      return { items: action.items, hydrated: true };

    case "add": {
      const existingItem = state.items.find(
        (item) => item.bookId === action.book.id,
      );

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.bookId === action.book.id
              ? { ...item, quantity: item.quantity + action.quantity }
              : item,
          ),
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            bookId: action.book.id,
            slug: action.book.slug,
            title: action.book.title,
            author: action.book.author,
            price: action.book.price,
            coverLabel: action.book.coverLabel,
            quantity: action.quantity,
          },
        ],
      };
    }

    case "updateQuantity":
      if (action.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.bookId !== action.bookId),
        };
      }

      return {
        ...state,
        items: state.items.map((item) =>
          item.bookId === action.bookId
            ? { ...item, quantity: action.quantity }
            : item,
        ),
      };

    case "remove":
      return {
        ...state,
        items: state.items.filter((item) => item.bookId !== action.bookId),
      };

    case "clear":
      return { ...state, items: [] };

    default:
      return state;
  }
}

function readStoredCart(): CartItem[] {
  try {
    const storedValue = window.localStorage.getItem(CART_STORAGE_KEY);
    return storedValue ? (JSON.parse(storedValue) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    dispatch({ type: "hydrate", items: readStoredCart() });
  }, []);

  useEffect(() => {
    if (!state.hydrated) {
      return;
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
  }, [state.hydrated, state.items]);

  const addItem = useCallback((book: Book, quantity = 1) => {
    dispatch({ type: "add", book, quantity });
  }, []);

  const updateQuantity = useCallback((bookId: string, quantity: number) => {
    dispatch({ type: "updateQuantity", bookId, quantity });
  }, []);

  const removeItem = useCallback((bookId: string) => {
    dispatch({ type: "remove", bookId });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "clear" });
  }, []);

  const getItemQuantity = useCallback(
    (bookId: string) =>
      state.items.find((item) => item.bookId === bookId)?.quantity ?? 0,
    [state.items],
  );

  const value = useMemo<CartContextValue>(() => {
    const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = state.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    return {
      items: state.items,
      hydrated: state.hydrated,
      itemCount,
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      getItemQuantity,
    };
  }, [addItem, clearCart, getItemQuantity, removeItem, state, updateQuantity]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
