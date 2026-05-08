"use client";

import {
  ShoppingCart,
  Search,
  Menu,
  X,
  ChevronRight,
  LogIn,
  UserPlus,
  User,
  LogOut,
  Bell,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import ModalLogin from "./auth/login";
import { api } from "@/lib/api-client";
import Cookies from "js-cookie";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const storedUser = localStorage.getItem("user");
      const token = localStorage.getItem("access_token");
      if (storedUser && token) {
        try {
          setUser(JSON.parse(storedUser));
          setIsLoggedIn(true);
        } catch (e) {
          console.error("Failed to parse user data", e);
        }
      } else {
        setUser(null);
        setIsLoggedIn(false);
      }
    };

    checkAuth();
    // Listen for storage changes (e.g. from login modal)
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  const handleLogout = async () => {
    try {
      // Optional: Panggil API logout untuk menghapus session di sisi server
      await api.post("/logout", {});
    } catch (error) {
      console.error("Error logging out from server:", error);
    } finally {
      // Selalu hapus data lokal apa pun hasil dari pemanggilan API
      localStorage.removeItem("user");
      localStorage.removeItem("access_token");
      Cookies.remove("access_token");
      setIsLoggedIn(false);
      setUser(null);

      // Beritahu tab/komponen lain tentang perubahan status login
      window.dispatchEvent(new Event("storage"));

      router.push("/");
      router.refresh();
    }
  };
  return (
    <header className="border-b border-gray-200 py-3 sticky top-0 bg-white z-50">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 lg:border-r lg:pr-6 border-gray-200 hover:opacity-80 transition-opacity"
        >
          <Image
            src="/app-logo.svg"
            alt="Logo"
            width={34}
            height={34}
            className="shrink-0"
          />
          <h1 className="font-semibold text-primary text-xl sm:text-2xl">
            Petualoka
          </h1>
        </Link>

        {/* Desktop Search Bar */}
        <div className="hidden md:flex flex-1 max-w-2xl px-6">
          <div className="relative w-full">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  router.push("/search");
                }
              }}
              placeholder="Cari perlengkapan petualanganmu..."
              className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 sm:gap-3">
          {/* Mobile Search Icon */}
          <button className="md:hidden p-2 text-slate-700 hover:bg-gray-100 rounded-full transition-colors">
            <Search size={22} />
          </button>

          <button
            onClick={() => router.push("/cart")}
            className="relative p-2 text-slate-700 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ShoppingCart size={22} />
            <span className="absolute -top-1 right-0.5 bg-red-500 text-white text-[10px] font-bold px-1 py-0.5 rounded-full border-2 border-white">
              0
            </span>
          </button>

          {/* Desktop Auth Buttons */}
          <div className="hidden sm:flex items-center gap-2">
            {isLoggedIn ? (
              <div className="relative group">
                <Link
                  href="/account/settings"
                  className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center overflow-hidden">
                    {user?.image ? (
                      <Image
                        src={user.image}
                        alt={user.name}
                        width={32}
                        height={32}
                      />
                    ) : (
                      <Image
                        src={`https://ui-avatars.com/api/?name=${user?.name?.split(" ")[0]}&background=f5f5f5`}
                        alt={user.name}
                        width={32}
                        height={32}
                      />
                    )}
                  </div>
                  <div className="flex flex-col items-start -space-y-0.5">
                    <span className="text-xs font-semibold text-slate-800 line-clamp-1 max-w-[100px]">
                      {user?.name || "Pengguna"}
                    </span>
                  </div>
                </Link>

                {/* Dropdown Menu */}
                <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-1">
                    <div className="px-4 py-2 border-b border-gray-50">
                      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                        Akun Saya
                      </p>
                    </div>
                    <Link
                      href="/account/settings"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-gray-50 transition-colors"
                    >
                      <User size={16} className="text-gray-400" />
                      Profil Saya
                    </Link>
                    <Link
                      href="/account/order-list"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-gray-50 transition-colors"
                    >
                      <ShoppingCart size={16} className="text-gray-400" />
                      Pesanan Saya
                    </Link>
                    <hr className="my-1 border-gray-100" />
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <LogOut size={16} />
                      Keluar
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowModal(true)}
                  className="px-5 py-2 rounded-full border border-primary text-primary font-semibold text-sm hover:bg-primary/5 transition-colors"
                >
                  Masuk
                </button>
                <button
                  onClick={() => router.push("/register")}
                  className="px-5 py-2 rounded-full bg-primary text-white font-semibold text-sm shadow-sm hover:bg-primary/90 transition-all active:scale-95"
                >
                  Daftar
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="sm:hidden p-2 text-slate-700 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] sm:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar Content */}
      <div
        className={`fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white z-[70] shadow-2xl transition-transform duration-300 ease-in-out sm:hidden ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Image src="/app-logo.svg" alt="Logo" width={28} height={28} />
              <span className="font-bold text-primary text-lg">Petualoka</span>
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={22} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            <div className="space-y-1 mb-8">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">
                Menu Utama
              </p>
              <button className="w-full flex items-center justify-between p-3 text-slate-700 hover:bg-gray-50 rounded-xl transition-colors">
                <span className="font-medium">Beranda</span>
                <ChevronRight size={18} className="text-gray-300" />
              </button>
              <button className="w-full flex items-center justify-between p-3 text-slate-700 hover:bg-gray-50 rounded-xl transition-colors">
                <span className="font-medium">Kategori</span>
                <ChevronRight size={18} className="text-gray-300" />
              </button>
              <button className="w-full flex items-center justify-between p-3 text-slate-700 hover:bg-gray-50 rounded-xl transition-colors">
                <span className="font-medium">Tentang Kami</span>
                <ChevronRight size={18} className="text-gray-300" />
              </button>
            </div>
          </div>

          <div className="p-5 border-t border-gray-100 bg-gray-50/50">
            {isLoggedIn ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary overflow-hidden">
                    {user?.image ? (
                      <Image
                        src={user.image}
                        alt={user.name}
                        width={48}
                        height={48}
                      />
                    ) : (
                      <User size={24} />
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-800">
                      {user?.name || "Pengguna"}
                    </span>
                    <span className="text-xs text-gray-500">
                      {user?.phone || "No. Telepon"}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-3 border border-red-200 text-red-500 font-bold rounded-xl bg-white hover:bg-red-50 transition-colors"
                >
                  <LogOut size={18} />
                  <span>Keluar Akun</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    setShowModal(true);
                  }}
                  className="flex items-center justify-center gap-2 py-3 border border-primary text-primary font-bold rounded-xl bg-white hover:bg-primary/5 transition-colors"
                >
                  <LogIn size={18} />
                  <span>Masuk</span>
                </button>
                <button
                  onClick={() => {
                    router.push("/register");
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <UserPlus size={18} />
                  <span>Daftar</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Suspense fallback={null}>
        <LoginModalHandler showModal={showModal} setShowModal={setShowModal} />
      </Suspense>
    </header>
  );
}

function LoginModalHandler({ 
  showModal, 
  setShowModal 
}: { 
  showModal: boolean, 
  setShowModal: (show: boolean) => void 
}) {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const showLogin = searchParams.get("showLogin");
    if (showLogin === "true") {
      setShowModal(true);
      
      // Clean up the URL
      const newUrl = window.location.pathname;
      window.history.replaceState({}, "", newUrl);
    }
  }, [searchParams, setShowModal]);

  return <ModalLogin isOpen={showModal} onClose={() => setShowModal(false)} />;
}
