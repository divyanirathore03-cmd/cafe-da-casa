export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Coffee' | 'Indian Starters' | 'Indian Mains' | 'Full Meals' | 'Desserts' | 'Beverages';
  details?: string;
  isCustomizable?: boolean;
}

export interface CartItem {
  id: string; // unique cart entry ID
  menuItem: MenuItem;
  quantity: number;
  selectedOptions?: {
    milk?: string;
    extraShots?: number;
    notes?: string;
  };
}

export type OrderStatus = 'Received' | 'Preparing' | 'Ready' | 'Completed';

export interface Order {
  id: string;
  tableNumber: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: OrderStatus;
  timestamp: string; // "10:42 AM" formatted
  timeRaw: Date;
  paymentMethod: string;
}

export interface CafeStats {
  totalOrders: number;
  totalRevenue: number;
  activeTables: string;
  newCustomersCount: number;
}
