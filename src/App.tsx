import React, { useState, useEffect } from 'react';
import { MenuItem, CartItem, Order, OrderStatus } from './types';
import { INITIAL_ORDERS, MENU_ITEMS } from './data';
import MenuScreen from './components/MenuScreen';
import CartScreen from './components/CartScreen';
import TrackingScreen from './components/TrackingScreen';
import AdminScreen from './components/AdminScreen';
import {
  Coffee,
  ShoppingBag,
  Clock,
  Shield,
  Utensils,
  Sparkles,
  Award,
  CircleDot,
  CheckCircle,
  Menu as MenuIcon,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Shared state: Orders database synchronized with localStorage
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('sc_orders');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Re-convert date strings back to Date objects
        return parsed.map((o: any) => ({
          ...o,
          timeRaw: new Date(o.timeRaw)
        }));
      } catch (e) {
        return INITIAL_ORDERS;
      }
    }
    return INITIAL_ORDERS;
  });

  // Client-side cart
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // Navigation & Role states
  const [currentRole, setCurrentRole] = useState<'customer' | 'admin'>('customer');
  const [currentView, setCurrentView] = useState<'menu' | 'cart' | 'tracker'>('menu');
  const [currentCategory, setCurrentCategory] = useState('All');
  
  // Tracked active order (default to first active order, or DC-8829)
  const [activeOrderId, setActiveOrderId] = useState<string | null>(() => {
    return 'DC-8829';
  });

  // Mobile menu control toggles
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Synchronize orders with localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('sc_orders', JSON.stringify(orders));
  }, [orders]);

  // Derive cart quantities
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Derive active order details
  const activeOrder = orders.find((o) => o.id === activeOrderId) || null;

  // Global methods
  const handleAddToCart = (menuItem: MenuItem) => {
    setCart((prev) => {
      // Check if item already exists in cart with same configurations
      const existingIdx = prev.findIndex((item) => item.menuItem.id === menuItem.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }
      return [
        ...prev,
        {
          id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          menuItem,
          quantity: 1,
          selectedOptions: { notes: menuItem.details ? 'Oat Milk option' : undefined }
        }
      ];
    });
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const handlePlaceOrder = (paymentMethod: string): Order => {
    const subtotal = cart.reduce((acc, c) => acc + c.menuItem.price * c.quantity, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    const newOrder: Order = {
      id: `DC-${Math.floor(1000 + Math.random() * 9000)}`,
      tableNumber: 'Table 12',
      items: [...cart],
      subtotal,
      tax,
      total,
      status: 'Received',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      timeRaw: new Date(),
      paymentMethod
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrderId(newOrder.id);
    setCart([]);
    return newOrder;
  };

  const handleUpdateStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  // Helper to check if there is an active (uncompleted) customer order to highlight in Nav
  const someOrderInProgress = orders.some((o) => o.tableNumber === 'Table 12' && o.status !== 'Completed');

  return (
    <div className="min-h-screen bg-background-cafe text-stone-100 flex flex-col items-stretch selection:bg-amber-400 selection:text-stone-950">
      {/* Dynamic Background Aura decor */}
      <div className="fixed top-0 left-0 right-0 h-[400px] bg-gradient-to-b from-stone-900/40 via-transparent to-transparent pointer-events-none z-0" />

      {/* Top Header Navigation */}
      <header className="sticky top-0 z-50 bg-[#140d0ce6] backdrop-blur-xl border-b border-stone-800/80 px-6 py-4 flex items-center justify-between shadow-lg">
        {/* Logo and Brand */}
        <div
          onClick={() => {
            setCurrentRole('customer');
            setCurrentView('menu');
          }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/25 group-hover:border-amber-400/50 transition duration-300">
            <Coffee className="w-5.5 h-5.5 text-amber-400 group-hover:rotate-12 transition-transform" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-amber-200 tracking-tight leading-none group-hover:text-amber-100 transition">
              Cafe Da Casa
            </h1>
            <span className="font-sans text-[9px] text-stone-400 uppercase tracking-widest block mt-0.5">Modern Luxury Indian Cafe</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        {currentRole === 'customer' && (
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-wider font-semibold font-sans">
            <button
              onClick={() => setCurrentView('menu')}
              className={`pb-1 border-b-2 transition duration-200 cursor-pointer ${
                currentView === 'menu'
                  ? 'border-amber-400 text-amber-200 font-bold'
                  : 'border-transparent text-stone-400 hover:text-stone-200'
              }`}
            >
              Menu
            </button>
            <button
              onClick={() => setCurrentView('cart')}
              className={`pb-1 border-b-2 transition duration-200 flex items-center gap-2 cursor-pointer ${
                currentView === 'cart'
                  ? 'border-amber-400 text-amber-200 font-bold'
                  : 'border-transparent text-stone-400 hover:text-stone-200'
              }`}
            >
              <span>Selections</span>
              {cartCount > 0 && (
                <span className="bg-amber-400 text-stone-950 font-bold px-2 py-0.5 rounded-full text-[10px] animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setCurrentView('tracker')}
              className={`pb-1 border-b-2 transition duration-200 flex items-center gap-2 cursor-pointer ${
                currentView === 'tracker'
                  ? 'border-amber-400 text-amber-200 font-bold'
                  : 'border-transparent text-stone-400 hover:text-stone-200'
              }`}
            >
              <span>Live Tracker</span>
              {someOrderInProgress && (
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping inline-block" />
              )}
            </button>
          </nav>
        )}

        {/* Global Role Switcher badge */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              if (currentRole === 'customer') {
                setCurrentRole('admin');
              } else {
                setCurrentRole('customer');
                setCurrentView('menu');
              }
            }}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 border transition duration-300 shadow-md cursor-pointer ${
              currentRole === 'admin'
                ? 'bg-amber-450 border-amber-400/30 text-amber-100 hover:bg-stone-850 hover:text-stone-300'
                : 'bg-stone-950 border-stone-850 text-stone-300 hover:border-amber-400/25'
            }`}
          >
            {currentRole === 'customer' ? (
              <>
                <Shield className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Merchant Admin Dashboard</span>
                <span className="sm:hidden">Merchant</span>
              </>
            ) : (
              <>
                <Utensils className="w-4 h-4 text-amber-300" />
                <span>To Dining Station</span>
              </>
            )}
          </button>

          {/* Mobile hamburger menu */}
          {currentRole === 'customer' && (
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 sm:hidden rounded-lg bg-stone-900 border border-stone-850 text-stone-400 hover:text-stone-200 active:scale-95 transition"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          )}
        </div>
      </header>

      {/* Mobile Nav Overlay Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && currentRole === 'customer' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden sticky top-20 z-40 bg-stone-950 border-b border-stone-850 flex flex-col px-6 py-4 space-y-4 text-sm uppercase tracking-widest font-semibold font-sans shadow-2xl"
          >
            <button
              onClick={() => {
                setCurrentView('menu');
                setMobileMenuOpen(false);
              }}
              className={`py-2 text-left ${currentView === 'menu' ? 'text-amber-400 font-bold' : 'text-stone-400'}`}
            >
              Menu Grid
            </button>
            <button
              onClick={() => {
                setCurrentView('cart');
                setMobileMenuOpen(false);
              }}
              className={`py-2 text-left flex justify-between ${currentView === 'cart' ? 'text-amber-400 font-bold' : 'text-stone-400'}`}
            >
              <span>Gourmet Cart</span>
              {cartCount > 0 && <span className="bg-amber-400 text-stone-950 rounded-full px-2 py-0.5 text-xs">{cartCount}</span>}
            </button>
            <button
              onClick={() => {
                setCurrentView('tracker');
                setMobileMenuOpen(false);
              }}
              className={`py-2 text-left flex justify-between items-center ${currentView === 'tracker' ? 'text-amber-400 font-bold' : 'text-stone-400'}`}
            >
              <span>Live Order Tracking</span>
              {someOrderInProgress && <span className="w-2.5 h-2.5 bg-amber-400 rounded-full animate-ping" />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container screen switch */}
      <main className="flex-grow relative z-10">
        {currentRole === 'admin' ? (
          <AdminScreen orders={orders} onUpdateStatus={handleUpdateStatus} />
        ) : currentView === 'menu' ? (
          <MenuScreen
            onAddToCart={handleAddToCart}
            cartCount={cartCount}
            onNavigate={setCurrentView}
            currentCategory={currentCategory}
            setCurrentCategory={setCurrentCategory}
          />
        ) : currentView === 'cart' ? (
          <CartScreen
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={setCurrentView}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <TrackingScreen activeOrder={activeOrder} onNavigate={setCurrentView} />
        )}
      </main>

      {/* Global Dining station info bar for customers */}
      {currentRole === 'customer' && (
        <footer className="fixed bottom-0 left-0 right-0 z-30 bg-[#16100ee8] backdrop-blur-md border-t border-stone-800/80 py-4 px-6 flex items-center justify-between text-xs text-stone-400 font-sans shadow-2xl">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <p>🧑‍💼 Welcome to <span className="text-stone-150 font-bold">Table 12</span> • Live contactless local session active</p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-stone-500" />
            <span>Cafe Da Casa v1.2</span>
          </div>
        </footer>
      )}
    </div>
  );
}
