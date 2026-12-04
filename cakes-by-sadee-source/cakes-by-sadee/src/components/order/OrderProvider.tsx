"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";
import type { Fulfilment, OrderLine } from "@/lib/whatsapp";

/**
 * Order basket + small bits of shared UI state (which sheet is open,
 * what to prefill in the studio / event forms).
 *
 * Only the basket items and the delivery form are saved in localStorage so
 * a customer who leaves and comes back doesn't lose their selection.
 * Nothing sensitive is stored: no phone numbers, no addresses beyond the
 * area name the customer typed.
 */

export type BasketItem = OrderLine & { key: string; productId?: string };

type Prefill = Record<string, string>;

type State = {
  items: BasketItem[];
  details: Fulfilment;
  basketOpen: boolean;
  productId: string | null;
  hydrated: boolean;
};

type Action =
  | { type: "hydrate"; items: BasketItem[]; details: Partial<Fulfilment> }
  | { type: "add"; item: BasketItem }
  | { type: "qty"; key: string; quantity: number }
  | { type: "remove"; key: string }
  | { type: "clear" }
  | { type: "details"; details: Partial<Fulfilment> }
  | { type: "basket"; open: boolean }
  | { type: "product"; id: string | null };

const STORAGE_KEY = "cbs-order-v1";

const initial: State = {
  items: [],
  details: { method: "pickup", branch: "Lagos", date: "", area: "", name: "", notes: "" },
  basketOpen: false,
  productId: null,
  hydrated: false,
};

function reducer(state: State, a: Action): State {
  switch (a.type) {
    case "hydrate":
      return {
        ...state,
        items: a.items,
        details: { ...state.details, ...a.details },
        hydrated: true,
      };
    case "add": {
      // Same product with identical choices → just increase quantity
      const same = state.items.find(
        (i) =>
          i.productId === a.item.productId &&
          i.name === a.item.name &&
          i.option === a.item.option &&
          i.flavour === a.item.flavour &&
          (i.message ?? "") === (a.item.message ?? "") &&
          (i.occasion ?? "") === (a.item.occasion ?? ""),
      );
      if (same) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.key === same.key ? { ...i, quantity: Math.min(99, i.quantity + a.item.quantity) } : i,
          ),
        };
      }
      return { ...state, items: [...state.items, a.item] };
    }
    case "qty":
      return {
        ...state,
        items: state.items.map((i) =>
          i.key === a.key ? { ...i, quantity: Math.max(1, Math.min(99, a.quantity)) } : i,
        ),
      };
    case "remove":
      return { ...state, items: state.items.filter((i) => i.key !== a.key) };
    case "clear":
      return { ...state, items: [] };
    case "details":
      return { ...state, details: { ...state.details, ...a.details } };
    case "basket":
      return { ...state, basketOpen: a.open, productId: a.open ? null : state.productId };
    case "product":
      return { ...state, productId: a.id };
  }
}

type Ctx = State & {
  count: number;
  addItem: (item: Omit<BasketItem, "key">) => void;
  setQty: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
  setDetails: (d: Partial<Fulfilment>) => void;
  openBasket: () => void;
  closeBasket: () => void;
  openProduct: (id: string) => void;
  closeProduct: () => void;
  prefillStudio: (p: Prefill | null) => void;
  prefillEvent: (p: Prefill | null) => void;
};

const OrderContext = createContext<Ctx | null>(null);

function safeRead(): { items?: BasketItem[]; details?: Partial<Fulfilment> } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      details: typeof parsed.details === "object" && parsed.details ? parsed.details : {},
    };
  } catch {
    return {};
  }
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const keyCounter = useRef(0);

  useEffect(() => {
    const saved = safeRead();
    dispatch({ type: "hydrate", items: saved.items ?? [], details: saved.details ?? {} });
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ items: state.items, details: state.details }),
      );
    } catch {
      /* storage unavailable (private mode) — the basket still works in memory */
    }
  }, [state.items, state.details, state.hydrated]);

  const addItem = useCallback((item: Omit<BasketItem, "key">) => {
    keyCounter.current += 1;
    dispatch({ type: "add", item: { ...item, key: `${Date.now()}-${keyCounter.current}` } });
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      ...state,
      count: state.items.reduce((n, i) => n + i.quantity, 0),
      addItem,
      setQty: (key, quantity) => dispatch({ type: "qty", key, quantity }),
      removeItem: (key) => dispatch({ type: "remove", key }),
      clear: () => dispatch({ type: "clear" }),
      setDetails: (details) => dispatch({ type: "details", details }),
      openBasket: () => dispatch({ type: "basket", open: true }),
      closeBasket: () => dispatch({ type: "basket", open: false }),
      openProduct: (id) => dispatch({ type: "product", id }),
      closeProduct: () => dispatch({ type: "product", id: null }),
      // Prefills are one-off messages to the forms, sent as DOM events
      prefillStudio: (prefill) => prefill && window.dispatchEvent(new CustomEvent("cbs:studio", { detail: prefill })),
      prefillEvent: (prefill) => prefill && window.dispatchEvent(new CustomEvent("cbs:event", { detail: prefill })),
    }),
    [state, addItem],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside <OrderProvider>");
  return ctx;
}
