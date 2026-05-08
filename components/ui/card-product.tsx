"use client";

import { Star, MapPin, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  originalPrice: number;
  discount: string;
  rating: number;
  sold: string;
  location: string;
  image: string;
  merchant: string;
  isOfficial: boolean;
}

export default function CardProduct({ product }: { product: Product }) {
  const router = useRouter();
  return (
    <div 
            key={product.id}
            onClick={()=>router.push(`/${product.slug}`)}
            className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all cursor-pointer flex flex-col h-full"
          >
            {/* Image Section */}
            <div className="relative aspect-square overflow-hidden bg-gray-50">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Discount Badge */}
              <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md shadow-sm">
                {product.discount}
              </div>

              {/* Promo Label (Bottom of Image) */}
              {/* <div className="absolute bottom-0 left-0 bg-[#2C9B86]/90 backdrop-blur-sm text-white text-[9px] font-bold px-2 py-1 rounded-tr-lg flex items-center gap-1">
                <span className="opacity-80">Promo</span>
                <span>Petualoka</span>
              </div> */}
            </div>

            {/* Content Section */}
            <div className="p-3 flex flex-col flex-1">
              <h3 className="text-slate-700 text-xs sm:text-sm line-clamp-2 leading-snug mb-1 group-hover:text-primary transition-colors">
                {product.name}
              </h3>
              
              <div className="mt-auto space-y-1">
                <p className="font-semibold text-slate-900 text-sm sm:text-base">
                  Rp{product.price.toLocaleString("id-ID")} /Hr
                </p>

                {/* Promo Text */}
                {/* <p className="text-[10px] text-orange-500 font-bold leading-none">
                  Hemat s.d 1% Pakai Bonus
                </p> */}

                {/* Rating & Sales */}
                <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-1">
                  <Star size={12} className="fill-yellow-400 text-yellow-400" />
                  <span className="font-medium text-slate-700">{product.rating}</span>
                  <span className="mx-0.5 text-gray-300">|</span>
                  <span>{product.sold} order</span>
                </div>

                {/* Merchant/Location */}
                <div className="flex items-center gap-1 text-[11px] text-gray-400 mt-1">
                  {product.isOfficial ? (
                    <CheckCircle2 size={12} className="text-purple-500 shrink-0" />
                  ) : (
                    <MapPin size={12} className="shrink-0" />
                  )}
                  <span className="truncate">{product.isOfficial ? product.merchant : product.location}</span>
                </div>
              </div>
            </div>
          </div>
  );
}