'use client';
import { useRouter } from "next/navigation";

const BLOGS = [
  {
    id: 1,
    title: "7 Tips Mendaki Gunung Lawu untuk Pemula agar Aman dan Nyaman",
    slug: "7-tips-mendaki-gunung-lawu-untuk-pemula-agar-aman-dan-nyaman",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=500&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Peralatan Wajib yang Harus Dibawa Saat Camping di Musim Hujan",
    slug: "peralatan-wajib-yang-harus-dibawa-saat-camping-di-musim-hujan",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=500&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Rekomendasi Spot Camping di Sekitar Jakarta dengan View Terbaik",
    slug: "rekomendasi-spot-camping-di-sekitar-jakarta-dengan-view-terbaik",
    image: "https://images.unsplash.com/photo-1537905569824-f89f14cceb68?q=80&w=500&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Cara Mencuci Tas Carrier agar Awet dan Tidak Merusak Bahan",
    slug: "cara-mencuci-tas-carrier-agar-awet-dan-tidak-merusak-bahan",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=500&auto=format&fit=crop"
  }
];

export default function Blog() {
  const router = useRouter();
  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col gap-1 px-1 sm:px-0">
        <h1 className="font-bold text-xl sm:text-2xl text-slate-800">Pusat Edukasi & Tips</h1>
        <p className="text-sm sm:text-base text-gray-500">
          Panduan lengkap dan inspirasi untuk memaksimalkan gaya hidup Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {BLOGS.map((blog) => (
          <div key={blog.id} className="group cursor-pointer space-y-3" onClick={() => router.push(`/blog/${blog.slug}`)}>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100">
              <img 
                src={blog.image} 
                alt={blog.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h3 className="font-semibold text-slate-800 text-sm sm:text-base line-clamp-2 leading-tight group-hover:text-primary transition-colors">
              {blog.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}