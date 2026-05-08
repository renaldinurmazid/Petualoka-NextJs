"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const BANNERS = [
  {
    id: 1,
    title: "Petualangan Seru Menantimu!",
    description:
      "Dapatkan perlengkapan camping terbaik dengan diskon hingga 50% hanya di bulan ini.",
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1200&auto=format&fit=crop",
    color: "from-primary/80 to-black/60",
    buttonText: "Belanja Sekarang",
  },
  {
    id: 2,
    title: "Eksplorasi Tanpa Batas",
    description:
      "Koleksi sepatu hiking terbaru dari brand ternama. Nyaman di segala medan.",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=1200&auto=format&fit=crop",
    color: "from-blue-600/80 to-black/60",
    buttonText: "Lihat Koleksi",
  },
  {
    id: 3,
    title: "Siap Untuk Mendaki?",
    description:
      "Temukan tips dan panduan mendaki gunung untuk pemula di blog kami.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop",
    color: "from-green-600/80 to-black/60",
    buttonText: "Baca Blog",
  },
];

export default function WelcomeBanner() {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === BANNERS.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? BANNERS.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <div className="relative w-full h-[180px] sm:h-[400px] md:h-[340px] overflow-hidden rounded-3xl group shadow-2xl shadow-gray-200">
      <div
        className="flex w-full h-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {BANNERS.map((banner) => (
          <div
            key={banner.id}
            className="relative min-w-full h-full overflow-hidden"
          >
            <img
              src={banner.image}
              alt={banner.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* <div
              className={`absolute inset-0 bg-linear-to-r ${banner.color} z-10`}
            /> */}
          </div>
        ))}
      </div>
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white hover:text-slate-900 transition-all opacity-0 group-hover:opacity-100 hidden sm:block"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white hover:text-slate-900 transition-all opacity-0 group-hover:opacity-100 hidden sm:block"
      >
        <ChevronRight size={24} />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2 sm:gap-3">
        {BANNERS.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1.5 sm:h-2 transition-all duration-300 rounded-full ${
              current === index
                ? "w-8 sm:w-10 bg-white"
                : "w-2 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
