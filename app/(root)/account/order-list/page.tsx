"use client";

import { Search, Calendar, ShoppingBag, MoreHorizontal, ChevronDown } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const STATUS_CHIPS = [
  "Semua",
  "Berlangsung",
  "Berhasil",
  "Tidak Berhasil",
  "E-tiket & E-voucher Aktif",
];

const ORDERS = [
  {
    id: "583347901310141966",
    date: "2 Apr 2026",
    status: "Selesai",
    type: "Belanja",
    merchant: "sansscode",
    product: {
      name: "Gantungan Kunci IT & Programming - Keychain Akrilik Custom Developer, Coding, ...",
      image: "https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?q=80&w=200&auto=format&fit=crop",
      quantity: 1,
      price: 17650,
      extraItems: 2,
    },
    totalPrice: 28857,
  },
  {
    id: "583347862439233038",
    date: "2 Apr 2026",
    status: "Selesai",
    type: "Belanja",
    merchant: "ecentio.indonesia",
    product: {
      name: "ecentio Batik Botol Minum Aesthetic Series Food Grade Plastik/Stainless Tumbler...",
      image: "https://images.unsplash.com/photo-1602143399827-7211ec3931f0?q=80&w=200&auto=format&fit=crop",
      quantity: 1,
      price: 226334,
      extraItems: 0,
    },
    totalPrice: 56329, // Note: Total might be different in real app, just following the UI
  },
];

export default function OrderListPage() {
  const [activeStatus, setActiveStatus] = useState("Semua");

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-slate-800">Daftar Transaksi</h2>

      {/* Filter Section */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search */}
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Cari transaksimu di sini"
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
            />
          </div>

          {/* Product Category Dropdown */}
          <button className="flex items-center justify-between px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 min-w-[180px] hover:bg-slate-50 transition-colors">
            <span>Semua Produk</span>
            <ChevronDown size={16} className="text-slate-400" />
          </button>

          {/* Date Picker */}
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-400 hover:bg-slate-50 transition-colors">
            <Calendar size={18} />
            <span>Pilih Tanggal Transaksi</span>
          </button>
        </div>

        {/* Status Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-slate-800 mr-2">Status</span>
          {STATUS_CHIPS.map((status) => (
            <button
              key={status}
              onClick={() => setActiveStatus(status)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all border ${
                activeStatus === status
                  ? "bg-emerald-50 border-primary text-primary"
                  : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"
              }`}
            >
              {status}
            </button>
          ))}
          <button className="text-primary text-xs font-medium hover:underline ml-2">
            Reset Filter
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {ORDERS.map((order) => (
          <div
            key={order.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden"
          >
            {/* Card Header */}
            <div className="p-4 flex flex-wrap items-center gap-3 border-b border-slate-50 text-xs text-slate-500">
              <span>{order.date}</span>
              <span className="bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded font-medium tracking-tight text-[10px]">
                {order.status}
              </span>
              <span className="ml-auto font-medium">{order.id}</span>
            </div>

            {/* Card Content */}
            <div className="p-4 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-primary/10 rounded flex items-center justify-center">
                   <ShieldCheck className="text-primary" size={14} />
                </div>
                <span className="font-medium text-slate-800 text-sm">
                  {order.merchant}
                </span>
              </div>

              <div className="flex flex-col md:flex-row gap-6">
                {/* Product Info */}
                <div className="flex-1 flex gap-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0 relative border border-slate-100">
                    <Image
                      src={order.product.image}
                      alt={order.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-slate-800 text-sm line-clamp-1">
                      {order.product.name}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {order.product.quantity} barang x Rp
                      {order.product.price.toLocaleString("id-ID")}
                    </p>
                    {order.product.extraItems > 0 && (
                      <p className="text-xs text-slate-400">
                        +{order.product.extraItems} produk lainnya
                      </p>
                    )}
                  </div>
                </div>

                {/* Vertical Divider (Desktop) */}
                <div className="hidden md:block w-px bg-slate-100" />

                {/* Total Section */}
                <div className="w-full md:w-auto md:min-w-[120px] space-y-1">
                   <p className="text-xs text-slate-400">Total Belanja</p>
                   <p className="text-sm font-bold text-slate-800">
                     Rp{order.totalPrice.toLocaleString("id-ID")}
                   </p>
                </div>
              </div>
            </div>

            {/* Card Footer */}
            <div className="px-4 pb-4 flex flex-wrap items-center justify-end gap-3">
              <button className="text-primary text-xs font-medium hover:underline mr-auto hidden sm:block">
                Lihat Detail Transaksi
              </button>
              <button className="px-8 py-2 border border-primary text-primary rounded-lg text-xs font-medium hover:bg-emerald-50 transition-colors">
                Ulas
              </button>
              <button className="px-8 py-2 bg-primary text-white rounded-lg text-xs font-medium hover:bg-primary/90 transition-all active:scale-[0.98]">
                Beli Lagi
              </button>
              <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:bg-slate-50 transition-colors">
                <MoreHorizontal size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Sub-component to avoid import errors if not global
function ShieldCheck({ className, size }: { className?: string; size?: number }) {
  return (
    <svg 
      className={className} 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}