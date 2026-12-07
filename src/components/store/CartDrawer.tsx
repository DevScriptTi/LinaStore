"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/utils";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export function CartDrawer() {
  const router = useRouter();
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQty,
    clearCart,
    cartCount,
    cartTotal,
  } = useCart();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
      }
    };

    if (isCartOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  return (
    <>
      {/* Dark Backdrop Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300 ease-in-out ${
          isCartOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      {/* Slide-Over Drawer Container */}
      <aside
        dir="rtl"
        aria-label="سلة التسوق"
        className={`fixed top-0 bottom-0 left-0 w-full sm:max-w-md bg-white dark:bg-[#18181b] border-r border-gray-200 dark:border-white/10 z-50 shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isCartOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/10 bg-white/80 dark:bg-[#18181b]/80 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-gray-900 dark:text-white">
                سلة التسوق
              </h2>
              {cartCount > 0 && (
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                  {cartCount} {cartCount === 1 ? "منتج واحد" : cartCount === 2 ? "منتجان" : "منتجات"}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1">
            {cartItems.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-red-500 hover:text-red-700 dark:hover:text-red-400 font-bold px-2.5 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                title="إفراغ السلة"
              >
                إفراغ السلة
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
              aria-label="إغلاق سلة التسوق"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        {cartItems.length === 0 ? (
          /* Empty State View */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="p-6 rounded-full bg-orange-50 dark:bg-orange-950/30 text-orange-500 dark:text-orange-400 border border-orange-200 dark:border-orange-900/40 shadow-inner">
              <ShoppingBag className="w-16 h-16 stroke-1" />
            </div>
            <div className="space-y-1.5 max-w-xs">
              <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">
                سلتك فارغة حالياً
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                لم تقم بإضافة أي منتجات إلى سلتك بعد. استكشف تشكيلتنا المميزة وأضف منتجاتك المفضلة!
              </p>
            </div>
            <Link
              href="/products"
              onClick={() => setIsCartOpen(false)}
              className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-xs font-extrabold shadow-md shadow-orange-600/20 active:scale-98 transition-all"
            >
              <span>تصفح المنتجات</span>
              <ArrowRight className="w-4 h-4 rotate-180" />
            </Link>
          </div>
        ) : (
          /* Cart Items List */
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-gray-100 dark:divide-white/10">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="py-4 first:pt-1 last:pb-2 flex items-start gap-4"
              >
                {/* Thumbnail */}
                <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 shrink-0 flex items-center justify-center">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ShoppingBag className="w-8 h-8 text-orange-400" />
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 space-y-1.5">
                  <h4 className="text-sm font-extrabold text-gray-900 dark:text-white line-clamp-2 leading-snug">
                    {item.name}
                  </h4>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-orange-600 dark:text-orange-400">
                      {formatCurrency(item.price)}
                    </span>
                    {item.quantity > 1 && (
                      <span className="text-[11px] text-gray-400">
                        (الإجمالي: {formatCurrency(item.price * item.quantity)})
                      </span>
                    )}
                  </div>

                  {/* Quantity Controls & Delete Icon */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center border border-gray-200 dark:border-white/10 rounded-xl bg-gray-50 dark:bg-white/5 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        className="p-1.5 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
                        aria-label="تقليل الكمية"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-extrabold text-gray-900 dark:text-white min-w-[24px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        className="p-1.5 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
                        aria-label="زيادة الكمية"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                      aria-label="حذف المنتج من السلة"
                      title="حذف المنتج"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Drawer Bottom Section */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-gray-200 dark:border-white/10 bg-white dark:bg-[#18181b] space-y-4 shadow-lg">
            {/* Total Price Display */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-base font-extrabold text-gray-900 dark:text-white">
                <span>المجموع الكلي:</span>
                <span className="text-xl font-black text-orange-600 dark:text-orange-400">
                  {formatCurrency(cartTotal)}
                </span>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>الشحن يتم حسابه في خطوة إتمام الطلب (الدفع عند الاستلام)</span>
              </p>
            </div>

            {/* Checkout Action Button */}
            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                router.push("/checkout");
              }}
              className="w-full py-4 px-6 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-orange-600/30 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>متابعة الطلب ({formatCurrency(cartTotal)})</span>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
