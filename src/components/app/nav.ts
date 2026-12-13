import {
  BarChart3,
  Boxes,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Tag,
  Users,
  Wallet,
  Warehouse,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: string;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export const navGroups: NavGroup[] = [
  {
    label: "Операции",
    items: [
      { href: "/dashboard", label: "Обзор", icon: LayoutDashboard },
      { href: "/dashboard/purchases", label: "Закупки", icon: ShoppingCart, badge: "5" },
      { href: "/dashboard/suppliers", label: "Поставщики", icon: Users },
      { href: "/dashboard/products", label: "Товары", icon: Package },
      { href: "/dashboard/warehouse", label: "Склад", icon: Warehouse },
    ],
  },
  {
    label: "Продажи",
    items: [
      { href: "/dashboard/listings", label: "Объявления", icon: Tag },
      { href: "/dashboard/orders", label: "Заказы", icon: Boxes, badge: "7" },
    ],
  },
  {
    label: "Деньги",
    items: [
      { href: "/dashboard/finance", label: "Финансы", icon: Wallet },
      { href: "/dashboard/analytics", label: "Аналитика", icon: BarChart3 },
    ],
  },
  {
    label: "Система",
    items: [{ href: "/dashboard/settings", label: "Настройки", icon: Settings }],
  },
];

export const allNavItems = navGroups.flatMap((group) => group.items);
