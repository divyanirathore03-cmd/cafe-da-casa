import React, { useState } from 'react';
import { MenuItem, CartItem, Order } from '../types';
import { MENU_ITEMS } from '../data';
import { ShoppingBag, Trash2, Plus, Minus, CreditCard, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartScreenProps {
  cart: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onPlaceOrder: (paymentMethod: string) => Order;
  onNavigate: (view: 'menu' | 'cart' | 'tracker' | 'admin') => void;
  onAddToCart: (item: MenuItem) => void;
}

export default function CartScreen({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onNavigate,
  onAddToCart,
}: CartScreenProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI / GPay •••• 9412');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [customUPI, setCustomUPI] = useState('');

  // Calculate prices
  const subtotal = cart.reduce((acc, c) => acc + c.menuItem.price * c.quantity, 0);
  const tax = subtotal * 0.08; // 8% GST/Service charge
  const total = subtotal + tax;

  // Localized Indian meal companion suggestions
  const companionOptions = [
    { id: 'm9', name: 'Golden Gulab Jamun', price: 150, img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800' },
    { id: 'm10', name: 'Fresh Lime Soda', price: 90, img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800' }
  ];

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    setIsProcessing(true);

    setTimeout(() => {
      const orderCreated = onPlaceOrder(paymentMethod);
      setIsProcessing(false);
      setPlacedOrder(orderCreated);
    }, 1500);
  };

  const handleSavePaymentMethod = (e: React.FormEvent) => {
    e.preventDefault();
    if (customUPI.trim()) {
      setPaymentMethod(`UPI (${customUPI})`);
    }
    setShowPaymentModal(false);
  };

  if (placedOrder) {
    return (
      <div className="fixed inset-0 z-[100] bg-[#120d0af2] backdrop-blur-md flex items-center justify-center p-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="max-w-md w-full bg-stone-900 border border-amber-500/20 p-8 rounded-3xl shadow-2xl space-y-6"
        >
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full bg-amber-400/10 flex items-center justify-center border border-amber-500/20">
              <CheckCircle className="w-12 h-12 text-amber-400 animate-pulse" />
            </div>
          </div>

          <h2 className="font-display text-3xl text-amber-200">Order Received!</h2>
          <p className="text-stone-300 text-sm">
            Thank you for dining at Cafe Da Casa. Our gourmet kitchen is preparing your artisan selection with care.
          </p>

          <div className="bg-stone-950/80 rounded-2xl p-5 border border-stone-800 text-left space-y-3 font-sans">
            <div className="flex justify-between">
              <span className="text-stone-400 text-xs uppercase tracking-wider">Order ID</span>
              <span className="font-bold text-amber-300">#{placedOrder.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400 text-xs uppercase tracking-wider">Preparation Status</span>
              <span className="font-bold text-amber-400">{placedOrder.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400 text-xs uppercase tracking-wider">Estimated Wait</span>
              <span className="font-semibold text-stone-200">10 - 15 mins</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400 text-xs uppercase tracking-wider">Dining Station</span>
              <span className="font-semibold text-stone-200">{placedOrder.tableNumber}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => onNavigate('tracker')}
              className="w-full bg-amber-400 text-stone-955 py-3.5 rounded-xl font-bold font-sans uppercase text-xs tracking-wider gold-glow hover:bg-amber-300 transition duration-300 cursor-pointer text-stone-950"
            >
              Track My Order Real-Time
            </button>
            <button
              onClick={() => onNavigate('menu')}
              className="w-full bg-transparent border border-stone-700/60 text-stone-400 py-3 rounded-xl font-sans text-xs uppercase tracking-wider hover:bg-stone-800/40 transition hover:text-stone-200 cursor-pointer"
            >
              Back to Digital Menu
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fade-in pt-8 pb-32 max-w-7xl mx-auto px-6" id="cart-view">
      <div className="space-y-4 mb-8">
        <h2 className="font-display text-4xl text-amber-100">Your Order</h2>
        <p className="text-stone-400 font-sans text-sm font-medium">Verify your final selections before placing request to our tandoor & coffee stations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Cart item list & Companion suggestion */}
        <div className="lg:col-span-7 space-y-8">
          {cart.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center flex flex-col items-center space-y-4">
              <ShoppingBag className="w-12 h-12 text-stone-500" />
              <p className="text-stone-400 font-sans text-sm">Your shopping basket is empty</p>
              <button
                onClick={() => onNavigate('menu')}
                className="bg-amber-400 text-stone-950 px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold transition hover:bg-amber-300"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="glass-card rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:border-amber-400/20 transition-all duration-300"
                >
                  {/* Item Image */}
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-stone-900 flex-shrink-0">
                    <img
                      className="w-full h-full object-cover"
                      src={item.menuItem.image}
                      alt={item.menuItem.name}
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-grow w-full">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-display text-lg text-amber-100">{item.menuItem.name}</h3>
                      <span className="font-display font-medium text-amber-300">₹{item.menuItem.price * item.quantity}</span>
                    </div>
                    
                    {item.menuItem.details && (
                      <p className="text-xs text-stone-400 font-sans mb-3">{item.menuItem.details}</p>
                    )}

                    <div className="flex justify-between items-center mt-4">
                      {/* Quantity selectors */}
                      <div className="flex items-center bg-stone-950 border border-stone-800 rounded-full overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1.5 text-stone-400 hover:text-amber-400 transition"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-sm text-stone-100 font-bold">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1.5 text-stone-400 hover:text-amber-400 transition"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-red-400 hover:text-red-350 font-sans text-xs flex items-center gap-1 cursor-pointer transition hover:underline"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Suggested localized additions */}
          {cart.length > 0 && (
            <div className="pt-4 border-t border-stone-900">
              <h4 className="text-stone-400 uppercase tracking-widest text-xs font-bold font-sans mb-4">Complete your fine experience</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {companionOptions.map((opt) => {
                  const alreadyInCart = cart.some((c) => c.menuItem.id === opt.id);
                  return (
                    <div
                      key={opt.id}
                      className="glass-card rounded-xl p-4 flex items-center justify-between gap-4 border border-stone-800/40 relative overflow-hidden"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={opt.img}
                          alt={opt.name}
                          className="w-11 h-11 rounded-full object-cover border border-stone-800"
                        />
                        <div>
                          <p className="font-display text-sm text-amber-100 font-medium">{opt.name}</p>
                          <p className="text-xs text-amber-400 font-semibold mt-0.5">₹{opt.price}</p>
                        </div>
                      </div>
                      <button
                        disabled={alreadyInCart}
                        onClick={() => {
                          const originalItem = MENU_ITEMS.find((m) => m.id === opt.id);
                          if (originalItem) onAddToCart(originalItem);
                        }}
                        className={`text-xs font-bold border rounded-full px-3 py-1 uppercase tracking-wider whitespace-nowrap ${
                          alreadyInCart
                            ? 'border-stone-700 text-stone-600 cursor-not-allowed'
                            : 'border-amber-400/40 text-amber-400 hover:bg-amber-400/10 cursor-pointer'
                        }`}
                      >
                        {alreadyInCart ? 'ADDED' : '+ ADD'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Checkout Summary Card */}
        <div className="lg:col-span-5">
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-amber-500/15 bg-stone-900/90 space-y-6">
            <h3 className="font-display text-xl text-amber-200">Bill Summary</h3>
            
            <div className="space-y-4 border-b border-stone-800 pb-6 text-sm text-stone-400 font-sans">
              <div className="flex justify-between font-medium">
                <span>Subtotal</span>
                <span className="text-stone-200">₹{subtotal}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>GST & Service Charge (8%)</span>
                <span className="text-stone-200">₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Contactless QR Delivery</span>
                <span className="text-emerald-400 font-semibold uppercase tracking-wider text-xs">Free</span>
              </div>
            </div>

            <div className="flex justify-between items-baseline pt-2">
              <span className="font-display text-stone-100 text-base">Grand Total</span>
              <span className="font-display text-3xl font-semibold text-amber-400">₹{total.toFixed(2)}</span>
            </div>

            <div className="space-y-3 pt-4">
              <button
                onClick={handlePlaceOrder}
                disabled={cart.length === 0 || isProcessing}
                className="w-full bg-amber-400 text-stone-955 py-4 rounded-xl font-display text-base font-semibold hover:bg-amber-300 transition-all shadow-xl shadow-amber-500/10 flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-stone-950"
              >
                {isProcessing ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-stone-950" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Sending to Kitchen...</span>
                  </>
                ) : (
                  <>
                    <span>Place Order (₹{total.toFixed(0)})</span>
                    <ArrowRight className="w-4 h-4 text-stone-950" />
                  </>
                )}
              </button>
              <p className="text-center text-[10px] text-stone-500">By sending your orders, the request goes directly to the tandoor/coffee terminal instantly.</p>
            </div>

            {/* Payment profile simulation */}
            <div className="mt-6 pt-6 border-t border-stone-800">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-stone-400 uppercase tracking-widest font-sans font-bold">Primary UPI Address</span>
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="text-amber-400 text-xs hover:underline font-semibold"
                >
                  Change
                </button>
              </div>
              <div className="flex items-center gap-3 bg-stone-950/60 p-4 rounded-xl border border-stone-850">
                <CreditCard className="w-5 h-5 text-amber-400" />
                <span className="text-xs sm:text-sm text-stone-100 font-sans font-semibold">{paymentMethod}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment simulated Edit modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-[120] bg-black/85 flex items-center justify-center p-4">
          <form
            onSubmit={handleSavePaymentMethod}
            className="glass-card max-w-sm w-full p-6 rounded-2xl border border-amber-500/30"
          >
            <h4 className="font-display text-amber-200 text-lg mb-4">Edit UPI ID Address</h4>
            <div className="mb-4">
              <label className="text-[10px] text-stone-400 uppercase tracking-widest font-sans font-bold block mb-2">
                UPI VPA Reference (e.g. name@okhdfcbank)
              </label>
              <input
                type="text"
                placeholder="example@paytm"
                required
                value={customUPI}
                onChange={(e) => setCustomUPI(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-lg p-3 text-stone-100 focus:outline-none focus:border-amber-400/80 text-sm font-sans"
              />
            </div>
            <div className="flex justify-end gap-2 text-xs uppercase font-sans font-semibold tracking-wider">
              <button
                type="button"
                onClick={() => setShowPaymentModal(false)}
                className="px-4 py-2 border border-stone-800 text-stone-400 hover:bg-stone-800/40 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-amber-400 text-stone-955 hover:bg-amber-300 rounded-lg text-stone-950"
              >
                Secure Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
