"use client";

import { useState } from "react";
import Modal from "../ui/modal";
import Image from "next/image";
import { api } from "@/lib/api-client";
import { useRouter } from "next/navigation";
import { auth, googleProvider } from "@/lib/firebase";
import { signInWithPopup } from "firebase/auth";
import Cookies from "js-cookie";

export default function ModalLogin({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!phoneNumber || !password) {
      setError("Nomor telepon dan kata sandi harus diisi");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post<any>("/login", {
        phone: phoneNumber,
        password: password,
      });

      if (response.status === "success") {
        localStorage.setItem("access_token", response.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        // Set cookie for middleware
        Cookies.set("access_token", response.data.access_token, { expires: 7 });

        // Notify other components (like Header) about the login
        window.dispatchEvent(new Event("storage"));

        onClose();
        router.push("/");
        router.refresh();
      } else {
        setError(response.message || "Terjadi kesalahan saat masuk");
      }
    } catch (err: any) {
      console.error("Login error:", err);
      setError(err.message || "Gagal menghubungi server. Silakan coba lagi.");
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
        onClose();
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
    <Modal isOpen={isOpen} onClose={onClose} title="Masuk">
      <div className="space-y-8">
        <div className="flex flex-col gap-4">
          {error && (
            <div className="p-3 text-xs text-red-500 bg-red-50 border border-red-200 rounded-lg">
              {error}
            </div>
          )}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="phone"
              className="text-sm font-medium text-slate-800"
            >
              No. Telepon
            </label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Masukan nomor hp"
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              disabled={isLoading}
              className="border p-2 border-gray-200 rounded-lg placeholder:text-sm focus:ring-none focus:border-primary outline-none disabled:bg-gray-50"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-800"
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukan password"
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              disabled={isLoading}
              className="border p-2 border-gray-200 rounded-lg placeholder:text-sm focus:ring-none focus:border-primary outline-none disabled:bg-gray-50"
            />
          </div>
          <button
            onClick={() => router.push("/forgot-password")}
            className="flex justify-end text-xs text-primary"
          >
            Lupa kata sandi?
          </button>
        </div>
        <button
          onClick={() => handleLogin()}
          disabled={isLoading}
          className="w-full p-2 text-white bg-primary rounded-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Memproses...
            </>
          ) : (
            "Selanjutnya"
          )}
        </button>
        <div className="relative flex items-center justify-center">
          <hr className="w-full border-gray-200" />
          <span className="absolute px-2 text-xs text-gray-500 bg-white">
            atau masuk dengan
          </span>
        </div>
        <button 
          onClick={handleGoogleLogin}
          disabled={isLoading}
          className="flex items-center justify-center gap-2 border border-gray-200 rounded-lg p-2 w-full font-medium text-slate-800 hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          <Image src="/icons/google.svg" alt="google" width={20} height={20} />
          Google
        </button>
      </div>
    </Modal>
  );
}
