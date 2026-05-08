import {
  MapPin,
  CheckCircle2,
  Shield,
  ChevronDown,
  ChevronRight,
  FileText,
  TicketPercent,
} from "lucide-react";
import Image from "next/image";

export default function CheckoutPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-800">Checkout</h1>
      <div className="flex flex-col lg:flex-row justify-start items-start gap-6 lg:gap-8">
        <div className="w-full lg:w-2/3 space-y-4">
          <div className="w-full bg-white border border-gray-100 rounded-xl p-4 space-y-2">
            <h6 className="font-semibold text-slate-800">Alamat Pengiriman</h6>
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2">
                  <MapPin size={20} className="fill-primary text-white shrink-0" />
                  <span className="text-sm font-semibold text-slate-800">
                    Rumah
                  </span>
                </div>
                <div className="h-1 w-1 rounded-full bg-slate-800 hidden xs:block"></div>
                <span className="text-sm font-medium text-slate-700">
                  Renaldi Nurmazid
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 items-start justify-between">
                <p className="text-sm font-light text-slate-600 flex-1">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Corrupti error eveniet ex. Quas quos optio incidunt sapiente
                  eius! Ex, asperiores.
                </p>
                <button className="border border-gray-200 text-xs text-gray-800 px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors shrink-0">
                  Ganti
                </button>
              </div>
            </div>
          </div>
          <div className="w-full bg-white border border-gray-100 rounded-xl p-4 sm:p-6 space-y-6">
            {/* Store Header */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-800 tracking-tight">Aerostreet</span>
            </div>

            {/* Product Item */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-slate-50 border border-gray-100 shrink-0">
                  <Image 
                    src="https://images.unsplash.com/photo-1624372927050-822d109f082e?q=80&w=1974&auto=format&fit=crop" 
                    alt="Product"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4">
                    <h3 className="text-sm text-slate-700 line-clamp-2 leading-relaxed">
                      Aerostreet Revano Celana Chinos Pria Hitam Kain Pants Cowok Men Casual Cotton Twill Stretch EAAAA
                    </h3>
                    <span className="text-sm font-bold text-slate-800 whitespace-nowrap">
                      1 x Rp189.900
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Latte, 36</p>
                </div>
              </div>

              {/* Shipping Selector Box */}
              <div className="ml-0 lg:ml-24 bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-slate-800">Standard (Rp18.000)</span>
                      <span className="bg-slate-100 text-slate-500 text-[10px] px-1.5 py-0.5 rounded font-medium">Bisa COD</span>
                    </div>
                    <p className="text-sm text-slate-600">Estimasi tiba 8 - 9 May</p>
                  </div>
                  <ChevronDown size={20} className="text-slate-400" />
                </div>
                <div className="px-4 py-3 border-t border-slate-100 flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer accent-primary"
                  />
                  <div className="flex items-center gap-1 text-xs">
                    <Shield size={14} className="text-slate-400" />
                    <span className="text-slate-600">
                      <span className="underline decoration-slate-300">Pakai Asuransi Pengiriman</span> (Rp1.300)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Note Section */}
            <div className="ml-0 lg:ml-24 pt-4 border-t border-slate-100 flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-slate-400" />
                <span className="text-sm text-slate-600">Kasih Catatan</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-300">0/200</span>
                <ChevronRight size={18} className="text-slate-300 group-hover:text-primary transition-colors" />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full lg:flex-1 space-y-6">
          {/* Payment Methods */}
          <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
            <div className="p-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-800">Metode Pembayaran</h3>
              <button className="text-primary text-sm font-semibold hover:opacity-80 transition-opacity">
                Lihat Semua
              </button>
            </div>
            <div className="divide-y divide-slate-50">
              {[
                { name: "BRI Virtual Account", logo: "BRI", selected: true },
                { name: "BCA Virtual Account", logo: "BCA", selected: false },
                { name: "Alfamart / Alfamidi / Lawson / Dan+Dan", logo: "Alfamart", selected: false },
                { name: "Mandiri Virtual Account", logo: "Mandiri", selected: false },
              ].map((method) => (
                <div key={method.name} className="p-4 flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-6 bg-slate-100 rounded flex items-center justify-center text-[8px] font-bold text-slate-400 shrink-0">
                      {method.logo}
                    </div>
                    <span className="text-sm text-slate-700 font-medium line-clamp-1">{method.name}</span>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${
                    method.selected 
                      ? "border-primary bg-white" 
                      : "border-slate-200"
                  }`}>
                    {method.selected && (
                      <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Promo Box */}
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4 flex items-center justify-between group cursor-pointer hover:bg-emerald-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center text-white shadow-sm shrink-0">
                <TicketPercent size={20} />
              </div>
              <span className="text-sm font-medium text-slate-700">Pakai promo biar makin hemat!</span>
            </div>
            <ChevronRight size={18} className="text-slate-400 group-hover:text-primary transition-colors" />
          </div>

          {/* Transaction Summary */}
          <div className="bg-white border border-gray-100 rounded-xl p-6 space-y-6 lg:sticky lg:top-24">
            <h3 className="text-base font-semibold text-slate-800">Cek ringkasan transaksimu, yuk</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Total Harga (1 Barang)</span>
                <span className="text-slate-700 font-medium">Rp379.800</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Total Ongkos Kirim</span>
                <span className="text-slate-700 font-medium">Rp18.000</span>
              </div>
              <hr className="border-slate-50" />
              <div className="flex justify-between items-center">
                <span className="text-base font-semibold text-slate-800">Total Tagihan</span>
                <span className="text-base font-semibold text-slate-800">Rp211.200</span>
              </div>
            </div>

            <button className="w-full bg-primary text-white py-3.5 text-sm rounded-lg font-medium flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-[0.98] transition-all">
              <CheckCircle2 size={20} />
              <span>Bayar Sekarang</span>
            </button>

            <p className="text-[10px] text-slate-400 text-center leading-relaxed">
              Dengan melanjutkan pembayaran, kamu menyetujui <span className="text-primary hover:underline cursor-pointer">S&K Asuransi Pengiriman & Proteksi</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
