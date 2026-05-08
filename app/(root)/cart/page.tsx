"use client";

import {
  Heart,
  Trash2,
  Plus,
  Minus,
  ChevronRight,
  TicketPercent,
  Check,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const initialCart = [
  {
    id: 1,
    store: "Consina Official Store",
    product:
      "Consina Magnum 4 & 5 Tenda Camping Kapasitas 4 Orang Outdoor Gunung Outbound | Outer Waterproof",
    variant: "Magnum 5 Iron Grey",
    price: 1495000,
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=2070&auto=format&fit=crop",
    quantity: 1,
    checked: true,
  },
  {
    id: 2,
    store: "Nasuku Store",
    product:
      "Nasuku - Paket 4 Pasang Kaos Kaki - Kaos Kaki Polos Tebal Anti Bau - Kaos Kaki Premium Nyaman Dipakai Seharian",
    variant: "MIX 4 PASANG",
    price: 48000,
    originalPrice: 160000,
    discount: "70%",
    image:
      "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=1974&auto=format&fit=crop",
    quantity: 1,
    checked: true,
  },
];

export default function CartPage() {
  const [cart, setCart] = useState(initialCart);

  const totalItems = cart.filter((item) => item.checked).length;
  const totalPrice = cart
    .filter((item) => item.checked)
    .reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-800">Keranjang</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-4">
          <div className="bg-white rounded-lg border border-gray-100 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={totalItems === cart.length}
                  className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer accent-primary"
                  onChange={() => {}}
                />
              </div>
              <span className="text-sm font-medium text-slate-700">
                Pilih Semua ({cart.length})
              </span>
            </div>
            <button className="text-primary text-sm font-semibold hover:opacity-80 transition-opacity">
              Hapus
            </button>
          </div>

          {/* Cart Groups */}
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden"
            >
              {/* Store Header */}
              <div className="p-4 border-b border-gray-50 flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={item.checked}
                  className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer accent-primary"
                  onChange={() => {}}
                />
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-800">
                    {item.store}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4 flex gap-4">
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer accent-primary mt-8 mr-4"
                    onChange={() => {}}
                  />
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-gray-50 border border-gray-100">
                    <Image
                      src={item.image}
                      alt={item.product}
                      fill
                      className="object-cover"
                    />
                    {item.discount && (
                      <div className="absolute top-0 left-0 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-br-lg">
                        {item.discount}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="text-sm text-slate-700 line-clamp-2 leading-snug flex-1">
                      {item.product}
                    </h3>
                    <div className="text-right">
                      <span className="text-base font-bold text-slate-800">
                        Rp{item.price.toLocaleString("id-ID")}
                      </span>
                      {item.originalPrice && (
                        <div className="text-xs text-gray-400 line-through">
                          Rp{item.originalPrice.toLocaleString("id-ID")}
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mb-4">{item.variant}</p>

                  <div className="flex items-center justify-end gap-6 mt-4">
                    <div className="flex items-center gap-4 text-gray-400">
                      <button className="hover:text-red-500 transition-colors">
                        <Heart size={20} />
                      </button>
                      <button className="hover:text-slate-800 transition-colors">
                        <Trash2 size={20} />
                      </button>
                    </div>

                    <div className="flex items-center border border-gray-200 rounded-full px-2 py-1 gap-4">
                      <button className="p-1 hover:text-primary transition-colors disabled:opacity-30">
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-semibold text-slate-700 min-w-[20px] text-center">
                        {item.quantity}
                      </span>
                      <button className="p-1 hover:text-primary transition-colors">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Section: Summary */}
        <div className="">
          <div className="bg-white rounded-xl border border-gray-100 p-6 sticky top-24 space-y-6">
            <h2 className="font-semibold text-slate-800">
              Ringkasan belanja
            </h2>

            <div className="flex justify-between items-center">
              <span className="text-slate-600 text-sm">Total</span>
              <span className="text-lg font-bold text-slate-800">
                Rp{totalPrice.toLocaleString("id-ID")}
              </span>
            </div>

            <div className="border border-gray-100 rounded-xl p-3 flex items-center justify-between group cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <TicketPercent size={20} className="text-primary" />
                <p className="text-xs text-slate-600 leading-tight">
                  Verifikasi nomor HP, biar bisa pake promo!
                </p>
              </div>
              <ChevronRight
                size={16}
                className="text-gray-400 group-hover:text-primary transition-colors"
              />
            </div>

            <Link href="/checkout">
              <button className="w-full bg-primary text-white py-3 rounded-lg font-medium text-sm shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-[0.98] transition-all">
                Beli ({totalItems})
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
