import CardProduct from "@/components/ui/card-product";
import { Star } from "lucide-react";

const PRODUCTS = [
  {
    id: 1,
    name: "Tenda Camping Waterproof 4 Orang Double Layer",
    slug: "tenda-camping-waterproof-4-orang-double-layer",
    price: 450000,
    originalPrice: 850000,
    discount: "47%",
    rating: 4.9,
    sold: "1rb+",
    location: "Jakarta Barat",
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=500&auto=format&fit=crop",
    merchant: "Eiger Official",
    isOfficial: true,
  },
  {
    id: 3,
    name: "Tas Carrier 60L Professional Adventure Series",
    slug: "tas-carrier-60l-professional-adventure-series",
    price: 585000,
    originalPrice: 750000,
    discount: "22%",
    rating: 5.0,
    sold: "250+",
    location: "Jakarta Selatan",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=500&auto=format&fit=crop",
    merchant: "Consina Adventure",
    isOfficial: true,
  },
  {
    id: 5,
    name: "Kompor Camping Portable Mini Windproof",
    slug: "kompor-camping-portable-mini-windproof",
    price: 850000,
    originalPrice: 120000,
    discount: "29%",
    rating: 4.9,
    sold: "10rb+",
    location: "Surabaya",
    image:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=500&auto=format&fit=crop",
    merchant: "Camping Gear ID",
    isOfficial: false,
  },
];

export default function SearchPage() {
  return (
    <div className="flex flex-col lg:flex-row gap-6 px-4 sm:px-6 lg:px-0">
      {/* Sidebar: Filters (Hidden on Mobile for better UX, shown on LG) */}
      <div className="hidden lg:block w-[240px] border border-gray-200 rounded-xl p-5 space-y-8 shrink-0 sticky top-24 self-start bg-white">
        <div className="space-y-4">
          <h6 className="text-sm font-semibold text-slate-800">Harga</h6>
          <div className="space-y-3">
            <div className="relative">
              <p className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                Rp
              </p>
              <input
                type="text"
                placeholder="Minimum"
                className="border w-full py-2.5 pl-9 border-gray-200 rounded-lg text-sm focus:border-primary outline-none transition-all placeholder:text-gray-300"
              />
            </div>
            <div className="relative">
              <p className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                Rp
              </p>
              <input
                type="text"
                placeholder="Maximum"
                className="border w-full py-2.5 pl-9 border-gray-200 rounded-lg text-sm focus:border-primary outline-none transition-all placeholder:text-gray-300"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h6 className="text-sm font-semibold text-slate-800">Rating</h6>
          <div className="space-y-2">
            {[3, 4].map((rating) => (
              <div key={rating} className="flex gap-3 items-center group cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  id={`rating-${rating}`}
                  className="accent-primary w-4 h-4 cursor-pointer"
                />
                <label htmlFor={`rating-${rating}`} className="flex items-center gap-1.5 cursor-pointer">
                  <Star fill="#f59e0b" className="text-amber-500" size={16} />
                  <span className="text-sm text-slate-600 group-hover:text-primary transition-colors">
                    {rating} ke atas
                  </span>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content: Search Results */}
      <div className="flex-1 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
          <p className="text-slate-500 text-sm">
            Menampilkan 1 - 55 barang untuk <strong className="text-slate-800 font-bold">"tenda"</strong>
          </p>
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <p className="text-slate-500 text-sm font-medium">Urutkan:</p>
            <select
              name="filter"
              id="filter"
              className="text-slate-700 text-sm border border-gray-200 px-3 py-2 rounded-lg outline-none focus:border-primary bg-white cursor-pointer"
            >
              <option value="recommended">Rekomendasi</option>
              <option value="most-popular">Terpopuler</option>
              <option value="newest">Terbaru</option>
              <option value="lowest-price">Harga Terendah</option>
              <option value="highest-price">Harga Tertinggi</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {PRODUCTS.map((product) => (
            <CardProduct key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
