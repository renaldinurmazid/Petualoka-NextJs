"use client";

import { useState, useEffect } from "react";
import Input from "../ui/input";
import Modal from "../ui/modal";
import { api } from "@/lib/api-client";
import { Loader2 } from "lucide-react";

export default function ModalUpdateData({
  isOpen,
  onClose,
  title,
  formTitle,
  field,
  initialValue,
  onSuccess,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  formTitle: string;
  field: string;
  initialValue: string;
  onSuccess: () => void;
}) {
  const [value, setValue] = useState(initialValue);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setValue(initialValue);
    setError(null);
  }, [initialValue, isOpen]);

  const handleSave = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.post<any>("/update-profile", {
        [field]: value,
      });

      if (response.status === "success") {
        onSuccess();
        onClose();
      } else {
        setError(response.message || "Gagal memperbarui data");
      }
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan koneksi");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="space-y-4 pt-2">
        {error && (
          <div className="p-3 text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg animate-in fade-in slide-in-from-top-1">
            {error}
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">
            {formTitle}
          </label>
          {field === "gender" ? (
            <div className="flex gap-6 py-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={value === "male"}
                  onChange={(e) => setValue(e.target.value)}
                  className="w-4 h-4 text-primary border-gray-300 focus:ring-primary cursor-pointer"
                />
                <span className="text-sm text-slate-600 group-hover:text-slate-800 transition-colors">
                  Laki-laki
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={value === "female"}
                  onChange={(e) => setValue(e.target.value)}
                  className="w-4 h-4 text-primary border-gray-300 focus:ring-primary cursor-pointer"
                />
                <span className="text-sm text-slate-600 group-hover:text-slate-800 transition-colors">
                  Perempuan
                </span>
              </label>
            </div>
          ) : (
            <Input
              placeholder={`Masukkan ${formTitle.toLowerCase()}`}
              type={field === "birth_date" ? "date" : "text"}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          )}
        </div>
        <div className="pt-2">
          <button
            onClick={handleSave}
            disabled={isLoading}
            className="w-full py-3 text-white bg-primary rounded-lg text-sm font-medium shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            Simpan Perubahan
          </button>
        </div>
      </div>
    </Modal>
  );
}
