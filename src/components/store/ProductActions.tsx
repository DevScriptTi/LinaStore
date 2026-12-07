"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/utils";
import {
  ShoppingBag,
  ShoppingCart,
  Plus,
  Minus,
  Check,
  CheckCircle2,
} from "lucide-react";

interface ProductActionsProps {
  product: {
    id: string;
    title: string;
    price: number;
    image?: string;
    isFreeShipping?: boolean;
  };
}

export function ProductActions({ product }: ProductActionsProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const { addToCart, setIsCartOpen } = useCart();

  const handleAddToCart = () => {
    addToCart(
      {
        id: product.id,
        name: product.title,
        price: product.price,
        image: product.image,
        quantity,
      },
      quantity
    );

    setIsAdded(true);
    setToastMessage(`تمت إضافة (${quantity}) من "${product.title}" إلى السلة بنجاح!`);
    setIsCartOpen(true);

    setTimeout(() => {
      setIsAdded(false);
    }, 2000);

    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <div className="space-y-4 pt-2">
      {/* Success Toast Banner */}
      {toastMessage && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700/60 text-emerald-800 dark:text-emerald-200 flex items-center justify-between text-xs font-bold shadow-md animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="line-clamp-1">{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="text-xs font-black text-orange-600 dark:text-orange-400 hover:underline px-2 py-0.5"
          >
            عرض السلة
          </button>
        </div>
      )}

      {/* Quantity Selector */}
      <div className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-[#1C1B1F] border border-gray-200 dark:border-white/10 shadow-sm">
        <div className="space-y-0.5">
          <span className="text-xs font-bold text-gray-700 dark:text-gray-300 block">
            الكمية المطلوبة:
          </span>
          <span className="text-[11px] text-gray-500 dark:text-gray-400">
            الإجمالي: {formatCurrency(product.price * quantity)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-800 dark:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="تقليل الكمية"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-black text-base w-8 text-center text-gray-900 dark:text-white">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-800 dark:text-white transition-colors"
            aria-label="زيادة الكمية"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Buttons Row: Direct Order & Add to Cart */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Direct Checkout Button */}
        <Link
          href={`/checkout/${product.id}?quantity=${quantity}`}
          className="w-full py-4 px-6 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-orange-600/30 active:scale-98 transition-all flex items-center justify-center gap-2 text-center"
        >
          <ShoppingBag className="w-5 h-5 shrink-0" />
          <span>أطلب الآن (الدفع عند الاستلام)</span>
        </Link>

        {/* Secondary Action: Add to Cart Button */}
        <button
          type="button"
          onClick={handleAddToCart}
          className={`w-full py-4 px-6 rounded-full font-extrabold text-sm sm:text-base border-2 transition-all flex items-center justify-center gap-2 active:scale-98 text-center ${
            isAdded
              ? "bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/25"
              : "bg-orange-50 dark:bg-orange-950/40 border-orange-500/50 text-orange-700 dark:text-orange-300 hover:bg-orange-100 dark:hover:bg-orange-900/50 shadow-sm"
          }`}
        >
          {isAdded ? (
            <>
              <Check className="w-5 h-5 text-white animate-in zoom-in" />
              <span>تمت الإضافة بنجاح!</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-5 h-5 shrink-0" />
              <span>أضف إلى السلة</span>
            </>
          )}
        </button>
      </div>

      {/* Free Shipping Highlight (if applicable) */}
      {product.isFreeShipping && (
        <div className="text-center pt-1">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
            🚚 هذا المنتج يشمل توصيل مجاني لجميع 58 ولاية!
          </span>
        </div>
      )}
    </div>
  );
}
