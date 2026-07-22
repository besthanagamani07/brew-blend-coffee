/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Plus, Minus, Trash2, ArrowRight, Tag, Percent, CreditCard, Ticket, CheckCircle2 } from 'lucide-react';
import { CartItem, MenuItem } from '../types';

interface CartViewProps {
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  addToast: (msg: string, type: 'success' | 'info') => void;
  onNavigateToMenu: () => void;
}

export default function CartView({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  addToast,
  onNavigateToMenu,
}: CartViewProps) {
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; rate: number; type: 'percentage' | 'flat' } | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [invoiceDetails, setInvoiceDetails] = useState<any>(null);

  // Price calculations
  const subtotal = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const taxRate = 0.08875; // NYC Sales Tax (8.875%)
  const tax = subtotal * taxRate;
  const packagingFee = subtotal > 0 ? 1.50 : 0; // Flat packaging pick-up fee

  let discountAmount = 0;
  if (appliedDiscount) {
    if (appliedDiscount.type === 'percentage') {
      discountAmount = subtotal * appliedDiscount.rate;
    } else {
      discountAmount = Math.min(appliedDiscount.rate, subtotal);
    }
  }

  const grandTotal = Math.max(0, subtotal + tax + packagingFee - discountAmount);

  const handleApplyCoupon = (e: FormEvent) => {
    e.preventDefault();
    if (subtotal === 0) {
      addToast('Add items to your cart before applying coupons!', 'info');
      return;
    }

    const code = couponCode.trim().toUpperCase();
    if (code === 'SUNRISEBOGO') {
      // Buy 1 Get 1 (Simulated as 25% off or find matching item to discount)
      setAppliedDiscount({ code, rate: 0.25, type: 'percentage' });
      addToast('Buy 1 Get 1 Sunrise coupon applied! Enjoy 25% off.', 'success');
    } else if (code === 'WEEKEND99') {
      setAppliedDiscount({ code, rate: 3.50, type: 'flat' });
      addToast('$3.50 Weekend Special discount applied!', 'success');
    } else if (code === 'STUDENT15') {
      setAppliedDiscount({ code, rate: 0.15, type: 'percentage' });
      addToast('Academic 15% Student Discount applied!', 'success');
    } else if (code === 'SUMMERCOCO') {
      setAppliedDiscount({ code, rate: 0.10, type: 'percentage' });
      addToast('Summer Promo applied! Enjoy 10% off & Free Cookie.', 'success');
    } else if (code === 'MIDNIGHT25') {
      setAppliedDiscount({ code, rate: 0.25, type: 'percentage' });
      addToast('Flash midnight 25% coupon applied!', 'success');
    } else {
      addToast('Invalid coupon code. Try: SUNRISEBOGO, WEEKEND99, or STUDENT15', 'info');
    }
    setCouponCode('');
  };

  const handleRemoveCoupon = () => {
    setAppliedDiscount(null);
    addToast('Coupon code removed.', 'info');
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    setIsCheckingOut(true);
    // Simulate payment authorization
    setTimeout(() => {
      const serial = 'BB-' + Math.floor(Math.random() * 900000 + 100000);
      setInvoiceDetails({
        serial,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        items: [...cart],
        subtotal,
        discount: discountAmount,
        discountCode: appliedDiscount?.code || null,
        tax,
        packagingFee,
        grandTotal,
      });
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      onClearCart();
      addToast('Order checkout complete! ☕ See your invoice below.', 'success');
    }, 1500);
  };

  if (checkoutComplete && invoiceDetails) {
    return (
      <div className="container mx-auto px-6 md:px-12 lg:px-24 py-12 pb-24 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white text-text-charcoal p-8 rounded-3xl shadow-2xl border border-amber-900/10 relative overflow-hidden"
        >
          {/* Header checkmark */}
          <div className="flex flex-col items-center justify-center text-center pb-6 border-b border-dashed border-gray-300">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-3" />
            <h2 className="text-2xl font-serif font-extrabold text-amber-950">
              Payment Confirmed
            </h2>
            <p className="text-xs text-gray-400 mt-1 uppercase font-mono tracking-wider">
              Pick up at Brew & Blend Bar
            </p>
          </div>

          {/* Invoice receipt fields */}
          <div className="py-6 space-y-4 font-mono text-xs text-gray-600">
            <div className="flex justify-between">
              <span>Invoice Serial:</span>
              <strong className="text-text-charcoal">{invoiceDetails.serial}</strong>
            </div>
            <div className="flex justify-between">
              <span>Date & Time:</span>
              <span>{invoiceDetails.date} @ {invoiceDetails.time}</span>
            </div>
            <div className="flex justify-between">
              <span>Method:</span>
              <span className="font-bold">Digital Pick-up Receipt</span>
            </div>

            {/* List of purchased items */}
            <div className="border-t border-b border-dashed border-gray-300 py-4 my-4 space-y-3">
              <span className="block text-gray-400 font-bold uppercase tracking-wider text-[10px]">Purchased Items</span>
              {invoiceDetails.items.map((item: CartItem) => (
                <div key={item.menuItem.id} className="flex justify-between text-xs text-text-charcoal font-medium">
                  <span>{item.menuItem.name} <strong className="text-gray-400">x{item.quantity}</strong></span>
                  <span>${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Pricing Details */}
            <div className="space-y-1.5 pb-4 border-b border-dashed border-gray-300">
              <div className="flex justify-between">
                <span>Cart Subtotal:</span>
                <span>${invoiceDetails.subtotal.toFixed(2)}</span>
              </div>
              {invoiceDetails.discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Coupon Discount ({invoiceDetails.discountCode}):</span>
                  <span>-${invoiceDetails.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>NYC Sales Tax (8.875%):</span>
                <span>${invoiceDetails.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Eco Pick-up Box Fee:</span>
                <span>${invoiceDetails.packagingFee.toFixed(2)}</span>
              </div>
            </div>

            {/* Invoice Total */}
            <div className="flex justify-between text-base font-bold text-amber-950 font-sans pt-4">
              <span>Grand Total Paid:</span>
              <span>${invoiceDetails.grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Barcode representation */}
          <div className="flex flex-col items-center justify-center pt-4 border-t border-dashed border-gray-300 text-center">
            {/* Simple barcode simulation with lines */}
            <div className="flex gap-0.5 h-12 w-64 bg-gray-100 p-2 items-center justify-center mb-2">
              {[2, 1, 3, 1, 4, 2, 1, 2, 4, 1, 3, 2, 1, 4, 1, 2, 3, 2, 1, 4].map((width, i) => (
                <span
                  key={i}
                  className="bg-black h-full"
                  style={{ width: `${width}px` }}
                />
              ))}
            </div>
            <span className="text-[10px] font-mono text-gray-400">Scan at Counter to Pick Up Order</span>
          </div>

          {/* Back to Menu */}
          <button
            id="invoice-back-btn"
            onClick={() => {
              setCheckoutComplete(false);
              setInvoiceDetails(null);
              onNavigateToMenu();
            }}
            className="w-full mt-6 py-3 bg-amber-700 hover:bg-amber-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transition-colors cursor-pointer"
          >
            Order More Delights
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 md:px-12 lg:px-24 py-12 pb-24">
      {/* Header */}
      <div className="text-center space-y-4 mb-12">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
          Your Selection
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-amber-950 dark:text-amber-100">
          Your Shopping Cart
        </h1>
        <div className="w-16 h-1 bg-amber-700 dark:bg-amber-400 mx-auto rounded-full" />
      </div>

      <AnimatePresence mode="wait">
        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Panel: Items Table */}
            <div className="lg:col-span-7 space-y-4">
              {cart.map((item) => (
                <motion.div
                  key={item.menuItem.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="flex items-center justify-between gap-4 p-4 rounded-2xl glass-card border border-amber-900/5 dark:border-white/5 shadow-sm"
                >
                  {/* Photo & Name */}
                  <div className="flex items-center gap-4">
                    <img
                      src={item.menuItem.image}
                      alt={item.menuItem.name}
                      className="w-16 h-16 rounded-xl object-cover border border-amber-900/10 dark:border-white/10"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-amber-950 dark:text-amber-100">
                        {item.menuItem.name}
                      </h3>
                      <p className="text-xs text-amber-900/60 dark:text-amber-400 font-mono font-semibold mt-0.5">
                        ${item.menuItem.price.toFixed(2)} each
                      </p>
                    </div>
                  </div>

                  {/* Quantity Actions & Delete */}
                  <div className="flex items-center gap-5">
                    <div className="flex items-center gap-2 border border-amber-900/10 dark:border-white/10 bg-white/30 dark:bg-black/10 rounded-xl p-1">
                      <button
                        id={`cart-minus-${item.menuItem.id}`}
                        onClick={() => onUpdateQuantity(item.menuItem.id, -1)}
                        className="p-1 hover:bg-amber-100 dark:hover:bg-amber-950/40 rounded-lg text-amber-900 dark:text-amber-300 transition-colors cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-mono font-bold text-text-charcoal dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        id={`cart-plus-${item.menuItem.id}`}
                        onClick={() => onUpdateQuantity(item.menuItem.id, 1)}
                        className="p-1 hover:bg-amber-100 dark:hover:bg-amber-950/40 rounded-lg text-amber-900 dark:text-amber-300 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      id={`cart-trash-${item.menuItem.id}`}
                      onClick={() => onRemoveItem(item.menuItem.id)}
                      className="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-500/10 dark:hover:bg-rose-500/15 rounded-xl transition-colors cursor-pointer"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}

              {/* Clear Cart Button */}
              <button
                id="cart-clear-all"
                onClick={onClearCart}
                className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 hover:text-rose-500 transition-colors flex items-center gap-1.5 ml-auto cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear Selection
              </button>
            </div>

            {/* Right Panel: Checkout Receipt Card */}
            <div className="lg:col-span-5 rounded-3xl glass-card border border-amber-900/10 dark:border-white/5 p-6 shadow-xl space-y-6">
              <h2 className="text-lg font-serif font-bold text-amber-950 dark:text-amber-100 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-700 dark:text-amber-400" />
                Order Summary
              </h2>

              {/* Coupon Code Input */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  id="cart-coupon-input"
                  type="text"
                  placeholder="Coupon: STUDENT15"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-grow px-4 py-2 bg-white/50 dark:bg-black/10 border border-amber-900/10 dark:border-white/10 rounded-xl text-xs outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-500/10 text-text-charcoal dark:text-white"
                />
                <button
                  id="cart-coupon-apply"
                  type="submit"
                  className="px-4 py-2 bg-amber-900/10 hover:bg-amber-900/20 dark:bg-white/5 dark:hover:bg-white/10 border border-amber-900/10 dark:border-white/10 rounded-xl text-xs font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5 cursor-pointer"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  Apply
                </button>
              </form>

              {/* Applied Discount Badge */}
              {appliedDiscount && (
                <div className="flex items-center justify-between p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl text-xs text-emerald-600 dark:text-emerald-400">
                  <div className="flex items-center gap-1.5 font-bold font-mono">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Applied Coupon: {appliedDiscount.code}</span>
                  </div>
                  <button
                    id="cart-coupon-remove"
                    onClick={handleRemoveCoupon}
                    className="text-[10px] font-bold underline uppercase cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}

              {/* Pricing Breakdowns */}
              <div className="space-y-3.5 font-medium text-xs text-gray-500 dark:text-gray-400 pb-4 border-b border-amber-900/5 dark:border-white/5">
                <div className="flex justify-between">
                  <span>Items Subtotal:</span>
                  <span className="text-text-charcoal dark:text-white">${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Coupon Discount:</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>NYC Sales Tax (8.875%):</span>
                  <span className="text-text-charcoal dark:text-white">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Eco Packaging Pick-up Fee:</span>
                  <span className="text-text-charcoal dark:text-white">${packagingFee.toFixed(2)}</span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="flex justify-between text-lg font-display font-extrabold text-amber-950 dark:text-amber-100">
                <span>Grand Total:</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>

              {/* Book Table Button or Checkout triggers */}
              <motion.button
                id="cart-checkout-btn"
                onClick={handleCheckout}
                disabled={isCheckingOut}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-amber-700 hover:bg-amber-600 text-white font-bold uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer disabled:opacity-50"
              >
                {isCheckingOut ? (
                  <>
                    <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-1"></span>
                    Authorizing Payment...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    Checkout Simulated Pick-Up
                  </>
                )}
              </motion.button>
              <span className="block text-[10px] font-mono text-center text-gray-400 leading-relaxed max-w-xs mx-auto">
                No real credit card is required. Checkout is safely simulated with local state.
              </span>
            </div>
          </div>
        ) : (
          <motion.div
            key="cart-empty"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24 bg-amber-500/5 rounded-3xl border border-dashed border-amber-900/15 max-w-lg mx-auto"
          >
            <ShoppingBag className="w-14 h-14 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-serif font-bold text-amber-950 dark:text-amber-200">
              Your Cart is Currently Empty
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 max-w-xs mx-auto leading-relaxed">
              Before you can checkout, you must add some handcrafted coffees or delicious snacks from our menu.
            </p>
            <button
              id="cart-empty-browse"
              onClick={onNavigateToMenu}
              className="mt-6 px-6 py-3 bg-amber-700 hover:bg-amber-600 text-white text-xs font-bold rounded-full uppercase tracking-wider shadow"
            >
              Discover Menu
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
