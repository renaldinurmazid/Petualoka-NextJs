"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api-client";
import { auth, googleProvider } from "@/lib/firebase";
import { signInWithPopup } from "firebase/auth";
import Cookies from "js-cookie";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    password: "",
    password_confirmation: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post<any>("/register", formData);

      if (response.status === "success") {
        localStorage.setItem("pending_verification_phone", formData.phone);
        localStorage.setItem("access_token", response.data.access_token);
        
        // Set cookie for middleware
        Cookies.set("access_token", response.data.access_token, { expires: 7 });

        router.push("/verification");
      }
    } catch (err: any) {
      setError(err.message || "Registrasi gagal. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();

      const response = await api.post<any>("/google-auth", {
        id_token: idToken,
      });

      if (response.status === "success") {
        localStorage.setItem("access_token", response.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        // Set cookie for middleware
        Cookies.set("access_token", response.data.access_token, { expires: 7 });

        window.dispatchEvent(new Event("storage"));
        router.push("/");
        router.refresh();
      } else {
        setError(response.message || "Gagal masuk dengan Google");
      }
    } catch (err: any) {
      console.error("Google Auth Error:", err);
      setError(err.message || "Terjadi kesalahan saat masuk dengan Google");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <header className="py-8 flex justify-center">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/app-logo.svg"
            alt="Petualoka Logo"
            width={40}
            height={40}
          />
          <span className="text-3xl font-semibold text-primary">Petualoka</span>
        </Link>
      </header>
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="hidden lg:flex flex-col items-center text-center">
            <div className="relative w-[600px] h-[400px]">
              <img
                src="./illustration/camp.svg"
                alt="Adventure Illustration"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-semibold text-slate-800">
                Sewa Gear Mudah Hanya di Petualoka
              </h1>
              <p className="text-gray-500 text-lg">
                Gabung dan rasakan kemudahan bertransaksi gear outdoor di
                Petualoka
              </p>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-white rounded-xl border border-gray-100 p-8 sm:p-10">
              <div className="text-center space-y-1 mb-8">
                <h2 className="text-2xl font-semibold text-slate-800">
                  Daftar Sekarang
                </h2>
                <p className="text-gray-500 text-sm">
                  Sudah punya akun Petualoka?{" "}
                  <Link
                    href="/"
                    className="text-primary font-semibold hover:underline"
                  >
                    Masuk
                  </Link>
                </p>
              </div>

              {/* Google Register */}
              <button 
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition-all font-medium text-slate-700 mb-6 disabled:opacity-50"
              >
                <Image
                  src="/icons/google.svg"
                  alt="google"
                  width={20}
                  height={20}
                />
                <span>Google</span>
              </button>

              {/* Separator */}
              <div className="flex items-center gap-4 mb-6 text-gray-400 text-sm">
                <div className="flex-1 h-px bg-gray-100" />
                atau
                <div className="flex-1 h-px bg-gray-100" />
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-3 bg-red-50 text-red-500 text-sm rounded-lg border border-red-100">
                    {error}
                  </div>
                )}

                <div className="relative group">
                  <label className="absolute -top-2.5 left-4 bg-white px-2 text-xs font-medium text-gray-500 transition-colors group-focus-within:text-primary">
                    Nama
                  </label>
                  <input
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-lg p-2 placeholder:text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-700"
                    placeholder="Masukan nama anda"
                  />
                </div>
                <div className="relative group">
                  <label className="absolute -top-2.5 left-4 bg-white px-2 text-xs font-medium text-gray-500 transition-colors group-focus-within:text-primary">
                    No. Telepon
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-lg p-2 placeholder:text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-700"
                    placeholder="Masukan nomor hp"
                  />
                </div>
                <div className="relative group">
                  <label className="absolute -top-2.5 left-4 bg-white px-2 text-xs font-medium text-gray-500 transition-colors group-focus-within:text-primary">
                    Password
                  </label>
                  <input
                    name="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-lg p-2 placeholder:text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-700"
                    placeholder="Masukan password"
                  />
                </div>
                <div className="relative group">
                  <label className="absolute -top-2.5 left-4 bg-white px-2 text-xs font-medium text-gray-500 transition-colors group-focus-within:text-primary">
                    Password Konfirmasi
                  </label>
                  <input
                    name="password_confirmation"
                    type="password"
                    required
                    value={formData.password_confirmation}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-lg p-2 placeholder:text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-700"
                    placeholder="Masukan password konfirmasi"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full bg-primary text-white font-medium py-2 rounded-lg cursor-pointer transition-all flex items-center justify-center ${
                    isLoading
                      ? "opacity-70 cursor-not-allowed"
                      : "hover:bg-primary/90"
                  }`}
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    "Daftar"
                  )}
                </button>
              </form>

              {/* TOS */}
              <p className="text-[11px] text-gray-500 text-center leading-relaxed mt-8 px-4">
                Dengan mendaftar, saya menyetujui{" "}
                <Link
                  href="#"
                  className="text-primary font-semibold hover:underline"
                >
                  Syarat & Ketentuan
                </Link>{" "}
                serta{" "}
                <Link
                  href="#"
                  className="text-primary font-semibold hover:underline"
                >
                  Kebijakan Privasi Petualoka
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 text-sm border-t border-gray-50">
        <div className="flex items-center justify-center gap-4">
          <span>© 2026 Petualoka. All rights reserved.</span>
          <div className="w-1 h-1 bg-gray-200 rounded-full" />
          <Link href="#" className="text-primary hover:underline">
            Petualoka Care
          </Link>
        </div>
      </footer>
    </div>
  );
}
