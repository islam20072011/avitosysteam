"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  listings as seedListings,
  orders as seedOrders,
  products as seedProducts,
  purchases as seedPurchases,
  stockMoves as seedStockMoves,
  suppliers as seedSuppliers,
  transactions as seedTransactions,
} from "./demo-data";
import { addDays, todayISO } from "./format";
import type {
  Listing,
  Order,
  OrderStatus,
  Product,
  Purchase,
  PurchaseStatus,
  StockMove,
  Supplier,
  Transaction,
} from "./types";

type NewPurchaseInput = {
  supplierId: string;
  productId: string;
  qty: number;
  unitCost: number;
  note?: string;
};

type NewProductInput = {
  title: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  sizes?: string[];
};

type NewSupplierInput = {
  name: string;
  city: string;
  contact: string;
  categories: string;
  leadTime: number;
  terms: string;
};

type DemoState = {
  products: Product[];
  suppliers: Supplier[];
  purchases: Purchase[];
  orders: Order[];
  listings: Listing[];
  transactions: Transaction[];
  stockMoves: StockMove[];
};

type DemoContextValue = DemoState & {
  productById: (id: string) => Product | undefined;
  supplierById: (id: string) => Supplier | undefined;
  createPurchase: (input: NewPurchaseInput) => Purchase;
  advancePurchase: (id: string) => PurchaseStatus | undefined;
  setPurchaseStatus: (id: string, status: PurchaseStatus) => void;
  addProduct: (input: NewProductInput) => Product;
  adjustStock: (id: string, delta: number, note: string) => void;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  advanceOrder: (id: string) => OrderStatus | undefined;
  toggleListing: (id: string) => void;
  addSupplier: (input: NewSupplierInput) => Supplier;
  resetDemo: () => void;
};

const initialState: DemoState = {
  products: seedProducts,
  suppliers: seedSuppliers,
  purchases: seedPurchases,
  orders: seedOrders,
  listings: seedListings,
  transactions: seedTransactions,
  stockMoves: seedStockMoves,
};

const DemoContext = createContext<DemoContextValue | null>(null);

const purchaseFlow: Record<PurchaseStatus, PurchaseStatus | undefined> = {
  ordered: "paid",
  paid: "shipped",
  shipped: "received",
  delayed: "received",
  received: undefined,
  problem: "received",
};

const orderFlow: Record<OrderStatus, OrderStatus | undefined> = {
  new: "paid",
  paid: "shipped",
  shipped: "delivered",
  delivered: "done",
  done: undefined,
  returned: undefined,
  cancelled: undefined,
};

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(initialState);

  const productById = useCallback(
    (id: string) => state.products.find((p) => p.id === id),
    [state.products],
  );

  const supplierById = useCallback(
    (id: string) => state.suppliers.find((s) => s.id === id),
    [state.suppliers],
  );

  const createPurchase = useCallback((input: NewPurchaseInput) => {
    const purchase: Purchase = {
      id: `pur-${Date.now()}`,
      number: `ЗК-${1043 + Math.floor(Math.random() * 40)}`,
      supplierId: input.supplierId,
      date: todayISO(),
      eta: addDays(todayISO(), 7),
      status: "ordered",
      items: [{ productId: input.productId, qty: input.qty, unitCost: input.unitCost }],
      total: input.qty * input.unitCost,
      paid: 0,
      tracking: "—",
      docs: 0,
      note: input.note?.trim() || "Новая закупка, ожидает подтверждения поставщика.",
    };
    setState((s) => ({ ...s, purchases: [purchase, ...s.purchases] }));
    return purchase;
  }, []);

  const setPurchaseStatus = useCallback((id: string, status: PurchaseStatus) => {
    setState((s) => ({
      ...s,
      purchases: s.purchases.map((p) => (p.id === id ? { ...p, status } : p)),
    }));
  }, []);

  const advancePurchase = useCallback(
    (id: string) => {
      const current = state.purchases.find((p) => p.id === id);
      if (!current) return undefined;
      const next = purchaseFlow[current.status];
      if (!next) return undefined;
      setState((s) => ({
        ...s,
        purchases: s.purchases.map((p) =>
          p.id === id
            ? {
                ...p,
                status: next,
                paid: next === "paid" || next === "shipped" || next === "received" ? p.total : p.paid,
              }
            : p,
        ),
      }));
      return next;
    },
    [state.purchases],
  );

  const addProduct = useCallback((input: NewProductInput) => {
    const code = input.category.slice(0, 2).toUpperCase();
    const product: Product = {
      id: `pr-${Date.now()}`,
      sku: `OBR-${code}-${String(Math.floor(Math.random() * 900) + 100)}`,
      title: input.title,
      category: input.category,
      cost: input.cost,
      price: input.price,
      stock: input.stock,
      reserved: 0,
      minStock: input.minStock,
      sizes: input.sizes,
      createdAt: todayISO(),
    };
    setState((s) => ({ ...s, products: [product, ...s.products] }));
    return product;
  }, []);

  const adjustStock = useCallback((id: string, delta: number, note: string) => {
    setState((s) => {
      const product = s.products.find((p) => p.id === id);
      if (!product) return s;
      const nextStock = Math.max(0, product.stock + delta);
      const applied = nextStock - product.stock;
      const move: StockMove = {
        id: `sm-${Date.now()}`,
        date: todayISO(),
        productId: id,
        type: applied >= 0 ? "in" : "out",
        qty: Math.abs(applied),
        note,
      };
      return {
        ...s,
        products: s.products.map((p) => (p.id === id ? { ...p, stock: nextStock } : p)),
        stockMoves: [move, ...s.stockMoves],
      };
    });
  }, []);

  const setOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setState((s) => {
      const order = s.orders.find((o) => o.id === id);
      const product = order ? s.products.find((p) => p.id === order.productId) : undefined;
      let products = s.products;
      if (order && product && status === "done" && order.status !== "done") {
        products = s.products.map((p) =>
          p.id === product.id ? { ...p, stock: Math.max(0, p.stock - 1) } : p,
        );
      }
      return {
        ...s,
        orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        products,
      };
    });
  }, []);

  const advanceOrder = useCallback(
    (id: string) => {
      const current = state.orders.find((o) => o.id === id);
      if (!current) return undefined;
      const next = orderFlow[current.status];
      if (!next) return undefined;
      setOrderStatus(id, next);
      return next;
    },
    [setOrderStatus, state.orders],
  );

  const toggleListing = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      listings: s.listings.map((l) =>
        l.id === id
          ? { ...l, status: l.status === "active" ? "paused" : l.status === "paused" ? "active" : l.status }
          : l,
      ),
    }));
  }, []);

  const addSupplier = useCallback((input: NewSupplierInput) => {
    const supplier: Supplier = {
      id: `sup-${Date.now()}`,
      name: input.name,
      contact: input.contact,
      city: input.city,
      categories: input.categories.split(",").map((c) => c.trim()).filter(Boolean),
      leadTime: input.leadTime,
      terms: input.terms,
      ordersCount: 0,
      turnover: 0,
      active: true,
    };
    setState((s) => ({ ...s, suppliers: [supplier, ...s.suppliers] }));
    return supplier;
  }, []);

  const resetDemo = useCallback(() => setState(clone(initialState)), []);

  const value = useMemo<DemoContextValue>(
    () => ({
      ...state,
      productById,
      supplierById,
      createPurchase,
      advancePurchase,
      setPurchaseStatus,
      addProduct,
      adjustStock,
      setOrderStatus,
      advanceOrder,
      toggleListing,
      addSupplier,
      resetDemo,
    }),
    [
      state,
      productById,
      supplierById,
      createPurchase,
      advancePurchase,
      setPurchaseStatus,
      addProduct,
      adjustStock,
      setOrderStatus,
      advanceOrder,
      toggleListing,
      addSupplier,
      resetDemo,
    ],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("useDemo must be used inside DemoProvider");
  return context;
}
