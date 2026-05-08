import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 mt-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Image src="/app-logo.svg" alt="Petualoka Logo" width={32} height={32} />
              <span className="text-2xl font-semibold text-primary">Petualoka</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Temukan perlengkapan petualangan terbaikmu. Kami menyediakan berbagai pilihan gear berkualitas untuk menemani setiap langkah penjelajahanmu.
            </p>
            {/* <div className="flex items-center gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                <Facebook size={20} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                <Twitter size={20} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                <Youtube size={20} />
              </Link>
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-slate-800 mb-6">Tentang Kami</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">Profil Petualoka</Link></li>
              <li><Link href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">Karir</Link></li>
              <li><Link href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">Blog & Artikel</Link></li>
              <li><Link href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">Hubungi Kami</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-slate-800 mb-6">Kategori Populer</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">Peralatan Camping</Link></li>
              <li><Link href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">Sepatu Hiking</Link></li>
              <li><Link href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">Tas Carrier</Link></li>
              <li><Link href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">Jaket Outdoor</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-slate-800 mb-6">Bantuan & Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-500">
                <MapPin size={18} className="text-primary shrink-0" />
                <span>Jl. Petualangan No. 123, Jakarta Selatan, Indonesia</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-500">
                <Phone size={18} className="text-primary shrink-0" />
                <span>+62 21 1234 5678</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-500">
                <Mail size={18} className="text-primary shrink-0" />
                <span>halo@petualoka.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-xs">
            © 2026 Petualoka. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-gray-400 hover:text-primary text-xs transition-colors">Kebijakan Privasi</Link>
            <Link href="#" className="text-gray-400 hover:text-primary text-xs transition-colors">Syarat & Ketentuan</Link>
            <Link href="#" className="text-gray-400 hover:text-primary text-xs transition-colors">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}