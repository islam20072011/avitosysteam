export type PurchaseStatus =
  | "ordered"
  | "paid"
  | "shipped"
  | "received"
  | "delayed"
  | "problem";

export type OrderStatus =
  | "new"
  | "paid"
  | "shipped"
  | "delivered"
  | "done"
  | "returned"
  | "cancelled";

export type ListingStatus = "active" | "paused" | "moderation" | "sold";

export type ProductStatus = "in_stock" | "low" | "out";

export type StockMoveType = "in" | "out" | "return" | "writeoff";

export type TransactionType = "income" | "expense";

export type Supplier = {
  id: string;
  name: string;
  contact: string;
  city: string;
  categories: string[];
  leadTime: number;
  terms: string;
  ordersCount: number;
  turnover: number;
  active: boolean;
};

export type Product = {
  id: string;
  sku: string;
  title: string;
  category: string;
  cost: number;
  price: number;
  stock: number;
  reserved: number;
  minStock: number;
  photo?: string;
  sizes?: string[];
  createdAt: string;
};

export type PurchaseItem = {
  productId: string;
  qty: number;
  unitCost: number;
};

export type Purchase = {
  id: string;
  number: string;
  supplierId: string;
  date: string;
  eta: string;
  status: PurchaseStatus;
  items: PurchaseItem[];
  total: number;
  paid: number;
  tracking: string;
  docs: number;
  note: string;
};

export type Order = {
  id: string;
  number: string;
  productId: string;
  customer: string;
  city: string;
  price: number;
  deliveryCost: number;
  status: OrderStatus;
  createdAt: string;
  tracking: string;
  channel: "Авито" | "Авито Доставка" | "Самовывоз";
};

export type Listing = {
  id: string;
  productId: string;
  title: string;
  price: number;
  views: number;
  favorites: number;
  status: ListingStatus;
  publishedAt: string;
  promoted: boolean;
};

export type Transaction = {
  id: string;
  date: string;
  type: TransactionType;
  category: string;
  amount: number;
  ref: string;
  note: string;
};

export type StockMove = {
  id: string;
  date: string;
  productId: string;
  type: StockMoveType;
  qty: number;
  note: string;
};

export type Issue = {
  id: string;
  kind: "low_stock" | "delay" | "return" | "payment";
  title: string;
  detail: string;
  href: string;
};

export type MonthPoint = {
  month: string;
  revenue: number;
  cost: number;
  profit: number;
  orders: number;
};

export type CategoryPoint = {
  category: string;
  revenue: number;
  profit: number;
  orders: number;
};
