import React, { useState } from 'react';
import { Order, OrderStatus } from '../types';
import { Check, Flame, BellRing, Trophy, Sparkles, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TrackingScreenProps {
  activeOrder: Order | null;
  onNavigate: (view: 'menu' | 'cart' | 'tracker' | 'admin') => void;
}

export default function TrackingScreen({ activeOrder, onNavigate }: TrackingScreenProps) {
  const [showHelpNotification, setShowHelpNotification] = useState(false);

  const order = activeOrder;

  const getStepProgress = (status: OrderStatus) => {
    switch (status) {
      case 'Received': return 1;
      case 'Preparing': return 2;
      case 'Ready': return 3;
      case 'Completed': return 4;
      default: return 1;
    }
  };

  const progressStep = order ? getStepProgress(order.status) : 2;

  const handleNeedHelp = () => {
    setShowHelpNotification(true);
    setTimeout(() => {
      setShowHelpNotification(false);
    }, 4000);
  };

  if (!order) {
    return (
      <div className="fade-in py-16 text-center max-w-xl mx-auto px-6 space-y-4" id="tracking-view-empty">
        <Trophy className="w-12 h-12 text-stone-600 mx-auto" />
        <h3 className="font-display text-2xl text-amber-200">No Active Order Tracked</h3>
        <p className="text-stone-400 text-sm">
          You don't currently have an order in progress. Browse our menu of exquisite Indian delicacies to begin your experience!
        </p>
        <button
          onClick={() => onNavigate('menu')}
          className="mt-4 bg-amber-400 text-stone-950 px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold cursor-pointer"
        >
          Explore Menu
        </button>
      </div>
    );
  }

  return (
    <div className="fade-in pt-8 pb-32 max-w-7xl mx-auto px-6" id="tracking-view">
      {/* Toast Notification for Summoning Assistance */}
      <AnimatePresence>
        {showHelpNotification && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] px-6 py-4 rounded-xl bg-amber-400/10 backdrop-blur-xl text-amber-200 border border-amber-400/40 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center gap-3 max-w-md w-full"
          >
            <div className="p-1.5 rounded-full bg-amber-400/25 text-amber-300">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <p className="font-bold text-xs uppercase tracking-wider text-amber-300">Gourmet Captain Summoned</p>
              <p className="text-xs text-stone-300">An assistant is on their way to Table 12 to assist you with order #{order.id}.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <section className="mb-12 text-center md:text-left">
        <h1 className="font-display text-3xl sm:text-4xl text-amber-100 mb-2">Live Order Status</h1>
        <p className="text-stone-400 text-sm font-sans font-medium">
          Order ID: <span className="text-amber-300 font-bold">#{order.id}</span> • Table 12 Contactless QR Station
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Animated Vertical Progress Timeline */}
        <section className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="relative flex flex-col space-y-10">
            {/* Progress Bar background connector */}
            <div className="absolute left-4 top-2 bottom-2 w-[2px] bg-stone-900">
              {/* Animated golden fill line */}
              <div
                className="absolute top-0 w-full bg-amber-400 transition-all duration-1000"
                style={{ height: `${Math.max(0, ((progressStep - 1) / 3) * 100)}%` }}
              />
            </div>

            {/* Step 1: Received */}
            <div className="relative flex items-start gap-6 group">
              <div
                className={`z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  progressStep >= 1
                    ? 'bg-amber-400 text-stone-950 shadow-lg shadow-amber-500/20 font-bold'
                    : 'bg-stone-900 text-stone-600 border border-stone-800'
                }`}
              >
                <Check className="w-4.5 h-4.5 text-stone-950 stroke-[3px]" />
              </div>
              <div className="font-sans">
                <h3 className={`font-display text-lg ${progressStep >= 1 ? 'text-amber-100 font-semibold' : 'text-stone-500'}`}>
                  Order Logged
                </h3>
                <p className="text-stone-400 text-xs mt-0.5 font-medium">{order.timestamp}</p>
              </div>
            </div>

            {/* Step 2: Preparing */}
            <div className="relative flex items-start gap-6 group">
              <div
                className={`z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  progressStep >= 2
                    ? 'bg-amber-400 text-stone-950 shadow-lg shadow-amber-500/20 font-bold node-pulse'
                    : 'bg-stone-900 text-stone-600 border border-stone-800'
                }`}
              >
                <Flame className={`w-4.5 h-4.5 ${progressStep >= 2 ? 'text-stone-950' : 'text-stone-600'}`} />
              </div>
              <div className="font-sans">
                <h3 className={`font-display text-lg ${progressStep >= 2 ? 'text-amber-100 font-semibold' : 'text-stone-500'}`}>
                  Aromas Rising (Preparing)
                </h3>
                <p className="text-stone-400 text-xs mt-0.5 italic leading-relaxed">
                  {progressStep === 2
                    ? 'Our gourmet chefs are tempering handpicked spices and preparing tandoor skewers...'
                    : progressStep > 2
                    ? 'Tempered delicacies successfully prepared'
                    : 'Awaiting kitchen allocation...'}
                </p>
              </div>
            </div>

            {/* Step 3: Ready */}
            <div className="relative flex items-start gap-6 group">
              <div
                className={`z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  progressStep >= 3
                    ? progressStep === 3 ? 'bg-amber-400 text-stone-950 shadow-lg shadow-amber-500/20 font-bold node-pulse' : 'bg-amber-400 text-stone-950'
                    : 'bg-stone-900 text-stone-600 border border-stone-800'
                }`}
              >
                <BellRing className={`w-4.5 h-4.5 ${progressStep >= 3 ? 'text-stone-950' : 'text-stone-600'}`} />
              </div>
              <div className="font-sans">
                <h3 className={`font-display text-lg ${progressStep >= 3 ? 'text-amber-100 font-semibold' : 'text-stone-500'}`}>
                  Dished & Ready
                </h3>
                <p className="text-stone-400 text-xs mt-0.5 leading-relaxed">
                  {progressStep === 3 ? 'Fresh, hot plates are ready for serving at your table!' : progressStep > 3 ? 'Delivered and served' : 'Cooking in progress...'}
                </p>
              </div>
            </div>

            {/* Step 4: Completed */}
            <div className="relative flex items-start gap-6 group">
              <div
                className={`z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  progressStep >= 4
                    ? 'bg-amber-400 text-stone-950 shadow-lg shadow-amber-500/20 font-bold'
                    : 'bg-stone-904 text-stone-600 border border-stone-800'
                }`}
              >
                <Trophy className={`w-4.5 h-4.5 ${progressStep >= 4 ? 'text-stone-950' : 'text-stone-600'}`} />
              </div>
              <div className="font-sans">
                <h3 className={`font-display text-lg ${progressStep >= 4 ? 'text-amber-100 font-semibold' : 'text-stone-500'}`}>
                  Gourmet Delight Complete
                </h3>
                <p className="text-stone-400 text-xs mt-0.5 leading-relaxed">
                  {progressStep === 4 ? 'Delightful culinary experience achieved. Enjoy your feast at Cafe Da Casa!' : 'Pending finish...'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Order Details container */}
        <section className="space-y-6">
          <div className="glass-card rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex justify-between items-end border-b border-stone-900 pb-6">
              <div>
                <h2 className="font-display text-2xl text-amber-200">Gourmet Receipts</h2>
                <p className="text-stone-400 font-sans text-xs uppercase tracking-widest mt-1 font-medium">
                  Prepared at: {order.status === 'Completed' ? 'Served' : 'Tandoor & Bar Stations'}
                </p>
              </div>
              <div className="text-right font-display">
                <span className="text-amber-400 font-bold text-2xl">₹{order.total}</span>
              </div>
            </div>

            <ul className="divide-y divide-stone-900 pr-2 custom-scrollbar max-h-[365px] overflow-y-auto">
              {order.items.map((item, id) => (
                <li key={id} className="flex justify-between items-center py-4">
                  <div className="flex items-center gap-4">
                    {item.menuItem.image && (
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-stone-950 border border-stone-900 flex-shrink-0">
                        <img
                          src={item.menuItem.image}
                          alt={item.menuItem.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                    <div className="font-sans">
                      <p className="text-stone-100 font-semibold text-sm">
                        {item.quantity}x {item.menuItem.name}
                      </p>
                      {item.selectedOptions?.notes && (
                        <p className="text-stone-400 text-xs mt-0.5 font-medium">{item.selectedOptions.notes}</p>
                      )}
                    </div>
                  </div>
                  <span className="text-amber-300 font-display font-medium text-sm">
                    ₹{item.menuItem.price * item.quantity}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Need Help trigger button */}
          <button
            onClick={handleNeedHelp}
            className="w-full py-4 rounded-xl border border-amber-400/25 bg-amber-400/5 text-amber-400 font-bold font-sans uppercase text-xs tracking-widest flex items-center justify-center gap-2 hover:bg-amber-400/10 hover:border-amber-400/50 transition-all active:scale-[0.98] cursor-pointer"
          >
            <HelpCircle className="w-4.5 h-4.5 animate-bounce" />
            <span>Summon Dining Captain</span>
          </button>
        </section>
      </div>
    </div>
  );
}
