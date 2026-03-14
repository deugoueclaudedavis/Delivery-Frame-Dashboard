export type Page =
  | "dashboard"
  | "report"
  | "products"
  | "consumers"
  | "transactions"
  | "invoices"
  | "settings"
  | "feedback"
  | "help";

export type Theme = "light" | "dark";

export interface NavItem {
  id: Page;
  label: string;
  icon: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}
