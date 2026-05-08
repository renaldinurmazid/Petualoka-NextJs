"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api-client";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function VerificationPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [timer, setTimer] = useState(60);
  const [phone, setPhone] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const storedPhone = localStorage.getItem("pending_verification_phone");
    if (!storedPhone) {
      router.push("/register");
    } else {
      setPhone(storedPhone);
    }

    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [router]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto focus next
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const otpString = otp.join("");
    if (otpString.length < 6) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post<any>("/verify-otp", {
        phone: phone,
        otp: otpString,
      });

      if (response.status === "success") {
        // Clear pending phone
        localStorage.removeItem("pending_verification_phone");
        // Redirect to login or dashboard
        router.push("/");
      }
    } catch (err: any) {
      setError(err.message || "Kode OTP salah atau sudah kadaluwarsa.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post<any>("/resend-otp", {
        phone: phone,
        type: "register",
      });

      if (response.status === "success") {
        setTimer(60);
        setOtp(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
      } else {
        setError(response.message || "Gagal mengirim ulang kode OTP.");
      }
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan koneksi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <header className="py-8 flex items-center justify-center relative">
        <Link
          href="/register"
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 flex items-center gap-2 text-gray-500 hover:text-primary transition-colors font-medium text-sm"
        >
          <ArrowLeft size={24} />
        </Link>
        <Link href="/" className="flex items-center gap-2">
          <Image src="/app-logo.svg" alt="Logo" width={40} height={40} />
          <span className="text-3xl font-semibold text-primary">Petualoka</span>
        </Link>
      </header>
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-xl border border-gray-200 p-8 sm:p-10">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <ShieldCheck className="w-10 h-10 text-primary" />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-semibold text-slate-800">
                Verifikasi Akun
              </h1>
              <p className="text-gray-500 text-sm leading-relaxed">
                Kami telah mengirimkan kode OTP ke nomor <br />
                <span className="font-semibold text-slate-700">{phone}</span>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-8">
              {error && (
                <div className="p-3 bg-red-50 text-red-500 text-sm rounded-xl border border-red-100">
                  {error}
                </div>
              )}

              <div className="flex justify-between gap-2 sm:gap-3">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold text-slate-800 bg-gray-50 border-2 border-transparent rounded-xl focus:border-primary focus:bg-white outline-none transition-all"
                  />
                ))}
              </div>

              <div className="space-y-4">
                <button
                  type="submit"
                  disabled={isLoading || otp.join("").length < 6}
                  className={`w-full bg-primary text-white font-medium py-3 rounded-lg cursor-pointer transition-all flex items-center justify-center shadow-lg shadow-primary/20 ${
                    isLoading || otp.join("").length < 6
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-primary/90 active:scale-[0.98]"
                  }`}
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    "Verifikasi Sekarang"
                  )}
                </button>

                <p className="text-sm text-gray-500">
                  Tidak menerima kode?{" "}
                  {timer > 0 ? (
                    <span className="text-primary font-medium">
                      Kirim ulang dalam {timer}s
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResend}
                      className="text-primary font-medium hover:underline"
                    >
                      Kirim Ulang
                    </button>
                  )}
                </p>
              </div>
            </form>
          </div>
        </div>
      </main>

      <footer className="py-8 text-center text-gray-400 text-sm border-t border-gray-50">
        <p>© 2026 Petualoka. All rights reserved.</p>
      </footer>
    </div>
  );
}
