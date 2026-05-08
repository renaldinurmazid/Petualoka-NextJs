"use client";

import { useState } from "react";
import { Voucher as VoucherType } from "@/types/api";
import Modal from "../ui/modal";

interface VoucherListProps {
  vouchers: VoucherType[];
}

export default function VoucherList({ vouchers }: VoucherListProps) {
  const [selectedVoucher, setSelectedVoucher] = useState<VoucherType | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (voucher: VoucherType) => {
    setSelectedVoucher(voucher);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedVoucher(null);
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    alert("Kode voucher berhasil disalin!");
  };

  return (
    <>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
        {vouchers.length > 0 ? (
          vouchers.map((voucher) => (
            <div
              key={voucher.id}
              className="w-[280px] sm:w-[380px] md:w-[420px] shrink-0 bg-white border border-gray-100 rounded-2xl sm:rounded-3xl overflow-hidden relative transition-all group"
            >
              {/* Top Section */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    {/* Voucher Icon */}
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 relative">
                      <div className="absolute -top-1 -right-1 flex gap-0.5">
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" />
                        <div className="w-1 h-1 bg-yellow-400 rounded-full delay-75" />
                      </div>
                      <svg
                        className="w-7 h-7 text-primary"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                        />
                      </svg>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold text-slate-800 text-lg leading-tight">
                        Diskon {voucher.formatted_value}
                      </h3>
                      <p className="text-xs text-gray-500 line-clamp-1">
                        {voucher.name}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => openModal(voucher)}
                    title="Info Voucher"
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Dashed Separator with Notches */}
              <div className="relative h-4 flex items-center">
                <div className="absolute left-0 -translate-x-1/2 w-6 h-6 bg-gray-50 border border-gray-100 rounded-full z-10" />
                <div className="w-full border-t border-dashed border-gray-200" />
                <div className="absolute right-0 translate-x-1/2 w-6 h-6 bg-gray-50 border border-gray-100 rounded-full z-10" />
              </div>

              {/* Bottom Section */}
              <div className="p-4 sm:p-6 pt-4 flex flex-col sm:flex-row gap-3">
                <div className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 font-semibold text-slate-700 tracking-wider text-xs sm:text-sm flex items-center justify-center uppercase">
                  {voucher.code}
                </div>
                <button
                  onClick={() => copyToClipboard(voucher.code)}
                  className="bg-primary text-white font-medium px-6 py-3 rounded-xl text-xs sm:text-sm hover:bg-primary/90 active:scale-95 transition-all shadow-lg shadow-primary/20 shrink-0"
                >
                  Salin Kode
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="w-full py-10 flex flex-col items-center justify-center bg-gray-50 rounded-3xl border border-dashed border-gray-200">
            <p className="text-gray-400 text-sm">Belum ada voucher tersedia</p>
          </div>
        )}
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Informasi Voucher"
      >
        <div className="bg-gray-50 rounded-2xl p-5 space-y-4 border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Nama Voucher</span>
            <span className="font-semibold text-slate-800 text-right">
              {selectedVoucher?.name}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Nilai Diskon</span>
            <span className="font-bold text-primary text-lg">
              {selectedVoucher?.formatted_value}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Min. Pembelian</span>
            <span className="font-semibold text-slate-800">
              {selectedVoucher?.formatted_min_purchase}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Vendor</span>
            <span className="font-semibold text-slate-800">
              {selectedVoucher?.vendor.name}
            </span>
          </div>
          <div className="flex justify-between items-start pt-2 border-t border-gray-200">
            <span className="text-gray-500 text-sm shrink-0">Deskripsi</span>
            <span className="text-sm text-slate-700 text-right ml-4">
              {selectedVoucher?.description}
            </span>
          </div>
        </div>
      </Modal>
    </>
  );
}
