"use client";

import Input from "@/components/ui/input";
import { api } from "@/lib/api-client";
import { ArrowLeft, Loader2, CheckCircle2, ShieldCheck, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleForgotPassword = async () => {
    if (!phoneNumber) {
      setError("Nomor HP harus diisi");
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const response = await api.post<any>("/forgot-password", {
        phone: phoneNumber,
      });

      if (response.status === "success") {
        setStep(2);
      } else {
        setError(response.message || "Gagal mengirim kode OTP");
      }
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan koneksi");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length < 6) {
      setError("Kode OTP harus 6 digit");
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const response = await api.post<any>("/verify-forgot-password", {
        phone: phoneNumber,
        otp: otp,
      });

      if (response.status === "success") {
        setStep(3);
      } else {
        setError(response.message || "Kode OTP tidak valid");
      }
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan koneksi");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (password.length < 8) {
      setError("Kata sandi minimal 8 karakter");
      return;
    }
    if (password !== passwordConfirmation) {
      setError("Konfirmasi kata sandi tidak cocok");
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const response = await api.post<any>("/change-password", {
        phone: phoneNumber,
        otp: otp,
        password: password,
        password_confirmation: passwordConfirmation,
      });

      if (response.status === "success") {
        setStep(4); // Success state
      } else {
        setError(response.message || "Gagal memperbarui kata sandi");
      }
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan koneksi");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const response = await api.post<any>("/resend-otp", {
        phone: phoneNumber,
        type: "forgot_password",
      });

      if (response.status === "success") {
        setSuccessMessage("Kode OTP baru telah dikirim");
      } else {
        setError(response.message || "Gagal mengirim ulang kode OTP");
      }
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan koneksi");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center bg-gray-50/30">
      <div className="max-w-md w-full space-y-8 py-12 px-6">
        <button 
          onClick={() => step > 1 && step < 4 ? setStep(step - 1) : router.push("/")}
          className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="text-gray-700" size={24} />
        </button>

        {/* Progress Bars */}
        {step < 4 && (
          <div className="grid grid-cols-3 gap-2">
            <div className={`h-1 w-full rounded-full transition-colors ${step >= 1 ? "bg-primary" : "bg-gray-200"}`}></div>
            <div className={`h-1 w-full rounded-full transition-colors ${step >= 2 ? "bg-primary" : "bg-gray-200"}`}></div>
            <div className={`h-1 w-full rounded-full transition-colors ${step >= 3 ? "bg-primary" : "bg-gray-200"}`}></div>
          </div>
        )}

        {successMessage && (
          <div className="p-3 text-xs text-green-600 bg-green-50 border border-green-100 rounded-lg animate-in fade-in slide-in-from-top-1">
            {successMessage}
          </div>
        )}

        {error && (
          <div className="p-3 text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg animate-in fade-in slide-in-from-top-1">
            {error}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex flex-col gap-2">
              <h2 className="text-lg font-semibold text-slate-800">
                Lupa kata sandi?
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                Masukkan nomor HP yang terdaftar. Kami akan mengirimkan kode
                verifikasi untuk atur ulang kata sandi Anda.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-sm font-medium text-slate-700">
                  Nomor HP
                </label>
                <Input
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Contoh: 081234567890"
                  type="tel"
                />
              </div>
              <button 
                onClick={handleForgotPassword}
                disabled={isLoading}
                className="w-full py-3 text-white bg-primary rounded-lg text-sm font-medium hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2"
              >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                Kirim Kode OTP
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex flex-col gap-2">
              <h2 className="text-lg font-semibold text-slate-800">
                Verifikasi OTP
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                Masukkan 6 digit kode OTP yang telah kami kirimkan ke nomor <span className="font-semibold text-slate-700">{phoneNumber}</span> via WhatsApp.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="otp" className="text-sm font-medium text-slate-700">
                  Kode OTP
                </label>
                <Input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="6 digit kode"
                  type="text"
                />
              </div>
              <button 
                onClick={handleVerifyOtp}
                disabled={isLoading || otp.length < 6}
                className="w-full py-3 text-white bg-primary rounded-lg text-sm font-medium shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2"
              >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                Verifikasi OTP
              </button>
              <button 
                onClick={handleResendOtp}
                disabled={isLoading}
                className="w-full text-center text-sm text-primary hover:underline disabled:opacity-50"
              >
                Kirim ulang kode
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex flex-col gap-2">
              <h2 className="text-lg font-semibold text-slate-800">
                Kata Sandi Baru
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                Buat kata sandi baru yang kuat dan unik untuk keamanan akun Anda.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-700">
                  Kata Sandi Baru
                </label>
                <Input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 8 karakter"
                  type="password"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-700">
                  Konfirmasi Kata Sandi
                </label>
                <Input
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  placeholder="Ulangi kata sandi baru"
                  type="password"
                />
              </div>
              <button 
                onClick={handleChangePassword}
                disabled={isLoading || !password || !passwordConfirmation}
                className="w-full py-3 text-white bg-primary rounded-lg text-sm font-medium shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2"
              >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                Simpan Kata Sandi
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col items-center text-center space-y-6 py-8 animate-in zoom-in duration-500">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
              <CheckCircle2 className="text-green-500 w-12 h-12" />
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-800">
                Berhasil Diperbarui!
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                Kata sandi Anda telah berhasil diubah. Silakan masuk kembali dengan kata sandi baru Anda.
              </p>
            </div>
            <button 
              onClick={() => router.push("/")}
              className="w-full py-3 text-white bg-primary rounded-lg text-sm font-medium shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-[0.98] transition-all"
            >
              Masuk Sekarang
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

