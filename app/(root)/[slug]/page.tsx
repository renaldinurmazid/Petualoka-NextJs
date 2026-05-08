import { Box, Star, Stars, ThumbsUp, MoreVertical } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const categoriesProduct = [
  "Peralatan Outdoor",
  "Fashion Outdoor",
  "Aksesoris",
  "Tenda",
];

const options = [
  {
    name: "Warna",
    option: ["Biru", "Merah", "Hijau", "Kuning"],
  },
  {
    name: "Ukuran",
    option: ["Kecil", "Sedang", "Besar"],
  },
];

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-sm font-extralight text-primary">
        {categoriesProduct.map((category) => (
          <Link key={category} href={`/search?category=${category}`}>
            {category} /
          </Link>
        ))}
      </div>
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex flex-col gap-2 w-full lg:w-140 lg:sticky lg:top-10 lg:h-140">
          <div className="bg-gray-100 rounded-xl aspect-square lg:h-full w-full"></div>
          <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
            <div className="bg-gray-100 rounded-xl h-20 w-20 shrink-0"></div>
            <div className="bg-gray-100 rounded-xl h-20 w-20 shrink-0"></div>
            <div className="bg-gray-100 rounded-xl h-20 w-20 shrink-0"></div>
          </div>
        </div>
        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <h1 className="text-lg font-medium text-slate-800 line-clamp-3">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Accusantium quae nemo architecto sequi perferendis maiores ab
              ratione, provident repellat ex.
            </h1>
            <div className="flex items-center justify-start gap-2">
              <p className="text-sm font-light">Terorder 250+</p>
              <div className="h-1 w-1 rounded-full bg-gray-800"></div>
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              <p className="text-sm font-extralight">
                4.8 <span className="text-gray-500">(68 Rating)</span>
              </p>
            </div>
          </div>
          <h4 className="text-3xl font-semibold text-slate-800">Rp45.000/Hr</h4>
          <hr className="text-gray-200" />
          <div className="space-y-4">
            {options.map((option) => (
              <div className="space-y-1" key={option.name}>
                <h6 className="text-sm font-medium text-slate-700">
                  {option.name}:{" "}
                </h6>
                <div className="flex flex-wrap gap-2">
                  {option.option.map((opt) => (
                    <button
                      key={opt}
                      className="border border-gray-300 px-4 py-2 rounded-md text-sm whitespace-nowrap"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <hr className="text-gray-200" />
          <div className="flex justify-start items-start gap-4">
            <div className="h-12 w-12 rounded-full bg-gray-200 shrink-0"></div>
            <div className="space-y-1">
              <h6 className="font-medium text-slate-700 text-sm">
                Eiger Adventure Store
              </h6>
              <div className="flex items-center gap-1">
                <Star size={12} className="fill-yellow-400 text-yellow-400" />
                <span className="text-xs text-slate-700">4,8(291)</span>
              </div>
              <div className="flex items-center gap-1">
                <Box size={12} className="text-gray-800" />
                <span className="text-xs text-slate-700">21 Produk</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 justify-between items-center">
            <button className="border text-primary rounded-md text-sm font-normal py-2 px-4 w-full bg-primary/10 transition-colors hover:bg-primary/20">
              Tambah ke keranjang
            </button>
            <button className="bg-primary w-full py-2 px-4 rounded-md text-white text-sm font-normal transition-colors hover:bg-primary/90">
              Sewa Sekarang
            </button>
          </div>
        </div>
      </div>
      <hr className="text-gray-200" />
      <div className="space-y-1">
        <h6 className="font-medium text-slate-800">Deskripsi Produk</h6>
        <p className="font-light text-sm">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit
          maxime natus aliquam accusamus voluptatibus tenetur, perferendis sint
          dolore similique ex consequatur sunt fugiat molestias veritatis
          deserunt vero nobis expedita ullam ab sequi voluptates quasi totam
          saepe. Accusantium maxime alias in hic mollitia! Ut unde rerum,
          aliquam odit sunt sequi necessitatibus.
        </p>
      </div>
      <div className="space-y-2">
        <h6 className="font-medium text-slate-800">Ulasan Produk</h6>
        <div className="border border-gray-200 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-start gap-8 md:gap-12 p-4 md:p-6">
          <div className="space-y-2 shrink-0">
            <div className="flex items-center gap-2">
              <Star className="fill-yellow-400 text-yellow-400" size={32} />
              <p>
                <span className="text-4xl font-bold">4.8</span>
                <span className="text-lg text-slate-400 font-medium"> / 5</span>
              </p>
            </div>
            <p className="text-sm font-medium text-slate-800">
              90% pembeli merasa puas
            </p>
            <div className="flex items-center gap-2">
              <p className="text-xs text-slate-500 font-light">83 rating</p>
              <div className="h-1 w-1 rounded-full bg-slate-300"></div>
              <p className="text-xs text-slate-500 font-light">49 ulasan</p>
            </div>
          </div>
          <div className="flex-1 flex flex-col sm:flex-row gap-6 sm:gap-12 w-full">
            <div className="flex-1 space-y-2">
              {[5, 4, 3].map((star) => {
                const counts: Record<number, number> = { 5: 69, 4: 6, 3: 1 };
                const count = counts[star];
                const percentage = (count / 83) * 100;
                return (
                  <div key={star} className="flex items-center gap-3">
                    <Star
                      size={14}
                      className="fill-yellow-400 text-yellow-400 shrink-0"
                    />
                    <span className="text-xs font-medium text-slate-600 w-2 shrink-0">
                      {star}
                    </span>
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-slate-400 w-8 shrink-0">
                      ({count})
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex-1 space-y-2">
              {[2, 1].map((star) => {
                const counts: Record<number, number> = { 2: 1, 1: 6 };
                const count = counts[star];
                const percentage = (count / 83) * 100;
                return (
                  <div key={star} className="flex items-center gap-3">
                    <Star
                      size={14}
                      className="fill-yellow-400 text-yellow-400 shrink-0"
                    />
                    <span className="text-xs font-medium text-slate-600 w-2 shrink-0">
                      {star}
                    </span>
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-slate-400 w-8 shrink-0">
                      ({count})
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="divide-y divide-gray-100">
        {[
          {
            id: 1,
            user: "Rizky Fauzi",
            rating: 5,
            date: "Seminggu yang lalu",
            comment:
              "Kualitas tendanya jempolan! Bahannya tebal dan tahan air. Sudah dicoba camping di Gunung Gede pas hujan deras, tetap kering di dalam. Highly recommended!",
            helpful: 12,
          },
          {
            id: 2,
            user: "Siti Aminah",
            rating: 5,
            date: "2 minggu yang lalu",
            comment:
              "Pengiriman cepat sekali, packing rapi. Barangnya sesuai pesanan dan warnanya cakep banget. Terima kasih Petualoka!",
            helpful: 5,
          },
          {
            id: 3,
            user: "Dedi Kurniawan",
            rating: 4,
            date: "1 bulan yang lalu",
            comment:
              "Tas carrier-nya nyaman dipakai, jahitan kuat. Cuma agak bingung awal pasang strap-nya, tapi setelah ketemu pas banget di punggung.",
            helpful: 8,
          },
        ].map((review) => (
          <div key={review.id} className="py-8 first:pt-0 last:pb-0 space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-medium text-sm">
                  {review.user
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h6 className="text-sm font-semibold text-slate-800">
                    {review.user}
                  </h6>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={`${
                            i < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400 font-light">
                      •
                    </span>
                    <span className="text-xs text-slate-400 font-light">
                      {review.date}
                    </span>
                  </div>
                </div>
              </div>
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <MoreVertical size={18} />
              </button>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {review.comment}
            </p>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-xs text-slate-500 hover:text-primary transition-colors group">
                <ThumbsUp
                  size={14}
                  className="group-hover:fill-primary/10 transition-colors"
                />
                <span>Membantu ({review.helpful})</span>
              </button>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full py-3 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors mt-6">
        Lihat Semua Ulasan
      </button>
    </div>
  );
}
