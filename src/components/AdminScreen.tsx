import React, { useState, useMemo } from 'react';
import { Order, OrderStatus } from '../types';
import {
  TrendingUp,
  CreditCard,
  Users,
  Grid,
  Search,
  Check,
  Flame,
  AlertTriangle,
  ChevronRight,
  Sparkles,
  Inbox
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminScreenProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
}

export default function AdminScreen({ orders, onUpdateStatus }: AdminScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Received' | 'Preparing' | 'Ready' | 'Completed'>('All');
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);
  const [inventoryStock, setInventoryStock] = useState(8); // % stock out of 100
  const [showOrderSuppliesToast, setShowOrderSuppliesToast] = useState(false);

  // Filter orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.tableNumber.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = selectedFilter === 'All' || order.status === selectedFilter;
      return matchesSearch && matchesFilter;
    });
  }, [orders, searchQuery, selectedFilter]);

  // Compute live key stats localized in Indian Rupees (₹)
  const stats = useMemo(() => {
    // base revenue of ₹45,000 for realistic high-end ops
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0) + 45000;
    const totalOrdersCount = orders.length + 342; // base stats index
    return {
      totalOrders: totalOrdersCount,
      todayRevenue: totalRevenue,
      activeTables: '12 / 15',
      newCustomers: 74
    };
  }, [orders]);

  // Active kitchen queue orders
  const kitchenQueue = useMemo(() => {
    return orders.filter((o) => o.status === 'Received' || o.status === 'Preparing');
  }, [orders]);

  const handleOrderSupplies = () => {
    setShowOrderSuppliesToast(true);
    setInventoryStock(100);
    setTimeout(() => {
      setShowOrderSuppliesToast(false);
    }, 3000);
  };

  const getStatusBadgeStyles = (status: OrderStatus) => {
    switch (status) {
      case 'Received':
        return 'bg-stone-850 text-stone-300 border-stone-800';
      case 'Preparing':
        return 'bg-amber-400/10 text-amber-300 border-amber-400/25';
      case 'Ready':
        return 'bg-emerald-400/10 text-emerald-300 border-emerald-400/25';
      case 'Completed':
        return 'bg-stone-900 text-stone-500 border-stone-850';
    }
  };

  return (
    <div className="fade-in pt-6 pb-32 max-w-7xl mx-auto px-6" id="admin-view">
      {/* Toast Notification for restocks */}
      <AnimatePresence>
        {showOrderSuppliesToast && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-full bg-stone-900 border border-emerald-400 text-emerald-250 font-medium text-sm shadow-2xl flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
            <span>Royal Cardamom & Indian exotic spices ordered! Inventory replenished.</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overview Header */}
      <section className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-850 pb-6">
        <div>
          <h1 className="font-display text-4xl text-amber-100">Cafe Da Casa Management</h1>
          <p className="font-sans text-xs text-stone-400 uppercase tracking-widest mt-1">Real-time Terminal • Table-order Operations Dashboard</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500" />
            <input
              type="text"
              placeholder="Search table or order ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-950/80 border border-stone-800 rounded-full py-2.5 pl-10 pr-4 text-stone-200 text-xs focus:outline-none focus:border-amber-400/60 placeholder-stone-500 font-sans"
            />
          </div>
          
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value as any)}
            className="bg-stone-950/80 border border-stone-800 rounded-full py-2.5 px-4 text-stone-300 text-xs focus:outline-none focus:border-amber-400/60 cursor-pointer font-sans font-medium"
          >
            <option value="All">All Statuses</option>
            <option value="Received">Received</option>
            <option value="Preparing">Preparing</option>
            <option value="Ready">Ready</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </section>

      {/* Top Row Stats Widgets */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Stat 1: Total Orders */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between bg-stone-900/40">
          <div className="flex justify-between items-start">
            <span className="p-2.5 bg-amber-400/10 rounded-xl text-amber-400 border border-amber-400/20">
              <Inbox className="w-5 h-5" />
            </span>
            <span className="text-emerald-400 text-xs font-semibold py-1 px-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">+18%</span>
          </div>
          <div className="mt-6 font-sans">
            <span className="text-[10px] text-stone-400 uppercase tracking-widest font-bold block mb-1">Total Orders (Today)</span>
            <span className="text-3xl text-stone-100 font-bold">{stats.totalOrders}</span>
          </div>
        </div>

        {/* Stat 2: Revenue */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between bg-stone-900/40">
          <div className="flex justify-between items-start">
            <span className="p-2.5 bg-amber-400/10 rounded-xl text-amber-400 border border-amber-400/20">
              <span className="font-bold text-lg leading-none">₹</span>
            </span>
            <span className="text-emerald-400 text-xs font-semibold py-1 px-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">+14.2%</span>
          </div>
          <div className="mt-6 font-sans">
            <span className="text-[10px] text-stone-400 uppercase tracking-widest font-bold block mb-1">Total Sales (Today)</span>
            <span className="text-3xl text-stone-100 font-bold">₹{stats.todayRevenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
          </div>
        </div>

        {/* Stat 3: Active table service */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between bg-stone-900/40">
          <div className="flex justify-between items-start">
            <span className="p-2.5 bg-amber-400/10 rounded-xl text-amber-400 border border-amber-400/20">
              <Grid className="w-5 h-5" />
            </span>
            <span className="text-amber-400 text-xs font-semibold py-1 px-2.5 rounded-full bg-amber-400/10 border border-amber-400/20">80% Occupied</span>
          </div>
          <div className="mt-6 font-sans">
            <span className="text-[10px] text-stone-400 uppercase tracking-widest font-bold block mb-1">Active Stations</span>
            <span className="text-3xl text-stone-100 font-bold">{stats.activeTables}</span>
          </div>
        </div>

        {/* Stat 4: Customers */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between bg-stone-900/40">
          <div className="flex justify-between items-start">
            <span className="p-2.5 bg-amber-400/10 rounded-xl text-amber-400 border border-amber-400/20">
              <Users className="w-5 h-5" />
            </span>
            <span className="text-emerald-400 text-xs font-semibold py-1 px-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">+31</span>
          </div>
          <div className="mt-6 font-sans">
            <span className="text-[10px] text-stone-400 uppercase tracking-widest font-bold block mb-1">QR Scan Sessions</span>
            <span className="text-3xl text-stone-100 font-bold">{stats.newCustomers}</span>
          </div>
        </div>
      </section>

      {/* Main Grid Area */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start mb-12">
        {/* Active Orders List Table */}
        <div className="xl:col-span-2 glass-card rounded-2xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-stone-850 flex justify-between items-center bg-stone-900/60">
            <h2 className="font-display text-xl text-amber-200">Active Dining Station Orders</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs text-stone-300">
              <thead>
                <tr className="bg-stone-950/40 border-b border-stone-900 text-stone-400 uppercase font-bold tracking-wider">
                  <th className="px-6 py-4">Station</th>
                  <th className="px-6 py-4">Items / Custom requests</th>
                  <th className="px-6 py-4">Timestamp</th>
                  <th className="px-6 py-4">Progress State</th>
                  <th className="px-6 py-4 text-right">Receipt details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-900/40">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-stone-500">
                      No active orders matched query.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-stone-900/20 transition group border-stone-900/45">
                      <td className="px-6 py-5 font-bold text-amber-200 text-sm whitespace-nowrap">
                        {ord.tableNumber}
                      </td>
                      
                      <td className="px-6 py-5 max-w-[200px]">
                        <p className="font-semibold text-stone-100 truncate">
                          {ord.items.map((i) => `${i.quantity}x ${i.menuItem.name}`).join(', ')}
                        </p>
                        <p className="text-[10px] text-amber-400 mt-1 truncate">
                          ID: #{ord.id} {ord.items[0]?.selectedOptions?.notes && `• Requested: ${ord.items[0].selectedOptions.notes}`}
                        </p>
                      </td>

                      <td className="px-6 py-5 text-stone-400 whitespace-nowrap">
                        {ord.timestamp}
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase border ${getStatusBadgeStyles(ord.status)}`}>
                            {ord.status}
                          </span>
                          
                          {ord.status !== 'Completed' && (
                            <button
                              onClick={() => {
                                const transitions: Record<OrderStatus, OrderStatus> = {
                                  Received: 'Preparing',
                                  Preparing: 'Ready',
                                  Ready: 'Completed',
                                  Completed: 'Completed'
                                };
                                onUpdateStatus(ord.id, transitions[ord.status]);
                              }}
                              className="p-1 rounded-md bg-stone-950 text-amber-400 hover:text-amber-300 border border-stone-850 active:scale-95 transition cursor-pointer"
                              title="Advance Progress State"
                            >
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>

                      <td className="px-6 py-5 text-right whitespace-nowrap">
                        <button
                          onClick={() => setSelectedOrderDetails(ord)}
                          className="text-amber-400 font-semibold hover:underline cursor-pointer"
                        >
                          Check Receipt [₹{ord.total}]
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar: Kitchen Station Tickets */}
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 flex flex-col pr-4 bg-stone-900/30">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-display text-xl text-amber-200">Kitchen Tickets</h2>
              <span className="text-[10px] bg-amber-400/10 text-amber-400 px-3 py-1 rounded-full uppercase tracking-wider font-sans font-bold border border-amber-400/20">
                {kitchenQueue.length} Active
              </span>
            </div>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-3 custom-scrollbar">
              {kitchenQueue.length === 0 ? (
                <div className="py-12 text-center text-stone-500 font-sans text-xs">
                  All active order items have been served! Kitchen queue clear.
                </div>
              ) : (
                kitchenQueue.map((card) => (
                  <div
                    key={card.id}
                    className="p-4 rounded-xl border border-stone-800 bg-stone-950/60 transition flex flex-col justify-between"
                  >
                    <div className="flex justify-between items-start mb-2 font-sans text-[10px]">
                      <span className="text-stone-500 font-bold uppercase">#{card.id}</span>
                      <span className="text-amber-400 font-bold capitalize tracking-wider italic">
                        {card.status}
                      </span>
                    </div>

                    <h4 className="font-display font-semibold text-stone-200 text-sm mb-2">{card.tableNumber}</h4>
                    
                    <ul className="text-xs text-stone-300 font-sans space-y-1.5 mb-4 border-b border-stone-900 pb-3">
                      {card.items.map((item, idx) => (
                        <li key={idx} className="flex justify-between">
                          <span className="font-medium text-stone-300">{item.menuItem.name}</span>
                          <span className="text-amber-300 font-medium">x{item.quantity}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => onUpdateStatus(card.id, card.status === 'Received' ? 'Preparing' : 'Ready')}
                      className="w-full py-2.5 bg-amber-400 text-stone-950 font-sans font-bold text-[10px] uppercase tracking-widest rounded-lg shadow-md hover:bg-amber-300 active:scale-95 transition cursor-pointer"
                    >
                      {card.status === 'Received' ? 'Assign To Cook' : 'Dispatch From Kitchen'}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Analytics & Inventory Alert Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 items-stretch">
        {/* Performance charts */}
        <div className="md:col-span-2 glass-card p-8 rounded-2xl flex flex-col justify-between overflow-hidden relative min-h-[340px]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-amber-400" />
              <span className="text-xs uppercase tracking-widest text-amber-400/80 font-bold font-sans">Delicacy Volume Insights</span>
            </div>
            <h3 className="font-display text-2xl text-amber-100 font-semibold mb-2">Peak Ordering Hours Performance</h3>
            <p className="text-stone-400 font-sans text-xs max-w-sm">
              Live updates showing high volumes for <span className="text-amber-300 font-semibold">Grand Royal Thali</span> and <span className="text-amber-300 font-semibold">Signature Velvet Latte</span> on peak weekends.
            </p>
          </div>

          {/* Golden themed chart bar */}
          <div className="mt-8 grid grid-cols-7 items-end gap-3 sm:gap-6 h-36 relative z-10 w-full pt-4">
            {[
              { day: 'Mon', height: '40%' },
              { day: 'Tue', height: '55%' },
              { day: 'Wed', height: '48%' },
              { day: 'Thu', height: '62%' },
              { day: 'Fri', height: '85%' },
              { day: 'Sat', height: '100%', highlight: true },
              { day: 'Sun', height: '78%' }
            ].map((bar, i) => (
              <div key={i} className="flex flex-col items-center gap-2 h-full justify-end font-sans group">
                <div className="relative w-full flex justify-center h-full items-end">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-500 hover:brightness-110 ${
                      bar.highlight
                      ? 'bg-amber-400' : 'bg-stone-850'
                     }`}
                    style={{
                      height: bar.height,
                      boxShadow: bar.highlight ? '0 0 15px rgba(212, 175, 55, 0.25)' : 'none'
                    }}
                  />
                </div>
                <span className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">{bar.day}</span>
              </div>
            ))}
          </div>

          <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Localized Inventory Spices & Cafe Essentials card */}
        <div className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between border border-stone-800 bg-stone-900/30">
          <div className="h-44 relative overflow-hidden bg-stone-950 flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800"
              alt="Indian Spices Inventory Cafe Da Casa"
              className="w-full h-full object-cover filter brightness-[0.7] grayscale hover:grayscale-0 duration-700 transition"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4 bg-orange-400/25 text-orange-300 border border-orange-400/30 px-3 py-1 rounded-md text-[9px] uppercase font-sans font-bold flex items-center gap-1 backdrop-blur-md">
              <AlertTriangle className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
              <span>Gourmet Spices Alert</span>
            </div>
          </div>

          <div className="p-6 flex-grow flex flex-col justify-between font-sans">
            <div>
              <h4 className="font-display font-semibold text-lg text-amber-200 mb-1.5">Indian Spices & Cardamom</h4>
              <p className="text-xs text-stone-300 leading-relaxed mb-6 font-medium">
                Premium saffron strands, Cardamom oil extract, and organic tandoor masalas are currently at <span className="text-red-400 font-bold">{inventoryStock}%</span> storage levels. Replenish immediately to safeguard masala gravies.
              </p>
            </div>

            <button
              onClick={handleOrderSupplies}
              className="w-full py-3.5 border border-amber-400/20 rounded-xl text-amber-400 font-bold uppercase text-xs tracking-widest hover:bg-amber-400/10 hover:border-amber-400/40 transition active:scale-[0.98] cursor-pointer"
            >
              Order Luxury Spices Set
            </button>
          </div>
        </div>
      </section>

      {/* Selected Order Receipt Details Modal */}
      {selectedOrderDetails && (
        <div className="fixed inset-0 z-[120] bg-black/85 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="glass-card max-w-sm w-full p-6 sm:p-8 rounded-2xl border border-amber-500/30 font-sans space-y-6 bg-stone-950">
            <div className="flex justify-between items-start border-b border-stone-900 pb-4">
              <div>
                <h4 className="font-display text-amber-100 text-lg">{selectedOrderDetails.tableNumber} Receipt</h4>
                <p className="text-stone-400 text-xs mt-0.5">ID: #{selectedOrderDetails.id}</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${getStatusBadgeStyles(selectedOrderDetails.status)}`}>
                {selectedOrderDetails.status}
              </span>
            </div>

            <ul className="divide-y divide-stone-900/60 max-h-[220px] overflow-y-auto custom-scrollbar pr-1">
              {selectedOrderDetails.items.map((item, idx) => (
                <li key={idx} className="flex justify-between py-3 text-xs text-stone-200">
                  <div>
                    <span className="font-semibold text-stone-100">{item.quantity}x {item.menuItem.name}</span>
                    {item.selectedOptions?.notes && (
                      <p className="text-[10px] text-stone-400 mt-0.5">Note: {item.selectedOptions.notes}</p>
                    )}
                  </div>
                  <span className="text-amber-300 font-semibold">₹{item.menuItem.price * item.quantity}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-2 border-t border-stone-900 pt-4 text-xs text-stone-400 font-medium">
              <div className="flex justify-between">
                <span>Basket Subtotal</span>
                <span>₹{selectedOrderDetails.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>GST Tax (8%)</span>
                <span>₹{selectedOrderDetails.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-stone-100 pt-1 border-t border-stone-900/40 font-bold">
                <span>Amount Settled</span>
                <span className="text-amber-400 font-display">₹{selectedOrderDetails.total.toFixed(2)}</span>
              </div>
              <div className="text-[9px] text-stone-400 italic pt-2">
                Settlement Channel: {selectedOrderDetails.paymentMethod}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedOrderDetails(null)}
                className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 hover:scale-102 transition text-stone-950 rounded-lg text-xs uppercase tracking-widest font-bold font-sans cursor-pointer"
              >
                Close Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
