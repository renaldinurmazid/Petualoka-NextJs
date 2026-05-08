import { Star, MapPin, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import CardProduct from "../ui/card-product";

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
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=500&auto=format&fit=crop",
    merchant: "Eiger Official",
    isOfficial: true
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
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=500&auto=format&fit=crop",
    merchant: "Consina Adventure",
    isOfficial: true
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
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=500&auto=format&fit=crop",
    merchant: "Camping Gear ID",
    isOfficial: false
  },
];

export default function Product() {
  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col gap-1 px-1 sm:px-0">
        <h1 className="font-bold text-xl sm:text-2xl text-slate-800">Rekomendasi Product</h1>
        <p className="text-sm sm:text-base text-gray-500">
          Temukan pengalaman terbaik dari para pengguna lainnya
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {PRODUCTS.map((product) => (
          <CardProduct key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
