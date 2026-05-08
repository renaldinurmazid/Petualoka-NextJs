"use client";

import { useState } from "react";
import { Lock, Fingerprint, ShieldCheck, Loader2 } from "lucide-react";
import Image from "next/image";
import { useAccount } from "../AccountContext";
import { api } from "@/lib/api-client";
import ModalUpdateData from "@/components/account/update-data";

const TABS = ["Biodata Diri", "Daftar Alamat", "Keamanan"];

export default function SettingsPage() {
  const { user, refreshUser } = useAccount();
  const [activeTab, setActiveTab] = useState("Biodata Diri");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: "",
    formTitle: "",
    field: "",
    value: "",
  });

  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
    }
  };

  const [isUploading, setIsUploading] = useState(false);

  const handleUploadImage = async () => {
    if (!imageFile) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", imageFile);

      const response = await api.post<any>("/update-profile-picture", formData);

      if (response.status === "success") {
        setImageFile(null);
        refreshUser();
      }
    } catch (error) {
      console.error("Error uploading image:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const openUpdateModal = (
    title: string,
    formTitle: string,
    field: string,
    value: string,
  ) => {
    setModalConfig({ title, formTitle, field, value: value || "" });
    setIsModalOpen(true);
  };

  if (!user) return null;

  const handlePickImage = () => {
    const fileInput = document.getElementById(
      "profile-picture-input",
    ) as HTMLInputElement;
    fileInput?.click();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-hide bg-white sticky top-0 z-10">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-all relative ${
              activeTab === tab
                ? "text-primary"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-primary rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-8 flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Left Column: Avatar & Quick Actions */}
        <div className="w-full lg:w-[320px] space-y-6 max-w-[280px] sm:max-w-sm mx-auto lg:mx-0">
          <div className="border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4 sm:space-y-5 bg-white shadow-sm sm:shadow-none">
            <div className="aspect-square relative rounded-xl overflow-hidden bg-slate-100 ring-1 ring-slate-100 mx-auto">
              {imageFile ? (
                <Image
                  src={URL.createObjectURL(imageFile)}
                  alt={user.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <Image
                  src={
                    user.profile_picture ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=f5f5f5&size=512`
                  }
                  alt={user.name}
                  fill
                  className="object-cover"
                />
              )}
            </div>
            <input
              type="file"
              id="profile-picture-input"
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
            {imageFile ? (
              <div className="flex gap-2">
                <button
                  onClick={handleUploadImage}
                  disabled={isUploading}
                  className="flex-1 bg-primary text-white py-2 rounded-xl text-sm font-medium hover:bg-primary/90 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {isUploading && (
                    <Loader2 size={16} className="animate-spin" />
                  )}
                  Simpan
                </button>
                <button
                  onClick={() => setImageFile(null)}
                  disabled={isUploading}
                  className="flex-1 border border-slate-200 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all active:scale-[0.98] disabled:opacity-70"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                onClick={handlePickImage}
                className="w-full border border-slate-200 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all active:scale-[0.98]"
              >
                Pilih Foto
              </button>
            )}
            <p className="text-[11px] text-slate-400 text-center px-2">
              Besar file: maksimum 2MB. Ekstensi file yang diperbolehkan: .JPG
              .JPEG .PNG
            </p>
          </div>
        </div>

        {/* Right Column: Profile & Contact Details */}
        <div className="flex-1 space-y-10">
          {/* Section: Biodata Diri */}
          <section className="space-y-4 sm:space-y-6">
            <h3 className="font-semibold text-slate-800">Ubah Biodata Diri</h3>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-y-6 text-sm">
              <span className="text-slate-500 sm:py-1 text-xs sm:text-sm uppercase sm:normal-case tracking-wider sm:tracking-normal font-semibold sm:font-normal">Nama</span>
              <div className="flex items-center gap-2 sm:py-1 mb-4 sm:mb-0">
                <span className="text-slate-800 font-medium">{user.name}</span>
                <button
                  onClick={() =>
                    openUpdateModal(
                      "Ubah Nama",
                      "Nama Lengkap",
                      "name",
                      user.name,
                    )
                  }
                  className="text-primary text-xs font-medium hover:underline ml-2 transition-all"
                >
                  Ubah
                </button>
              </div>

              <span className="text-slate-500 sm:py-1 text-xs sm:text-sm uppercase sm:normal-case tracking-wider sm:tracking-normal font-semibold sm:font-normal">Tanggal Lahir</span>
              <div className="flex items-center gap-2 sm:py-1 mb-4 sm:mb-0">
                <span className="text-slate-800 font-medium">
                  {user.birth_date || "-"}
                </span>
                <button
                  onClick={() =>
                    openUpdateModal(
                      "Ubah Tanggal Lahir",
                      "Tanggal Lahir",
                      "birth_date",
                      user.birth_date,
                    )
                  }
                  className="text-primary text-xs font-medium hover:underline ml-2 transition-all"
                >
                  {user.birth_date ? "Ubah" : "Tambah Tanggal Lahir"}
                </button>
              </div>

              <span className="text-slate-500 sm:py-1 text-xs sm:text-sm uppercase sm:normal-case tracking-wider sm:tracking-normal font-semibold sm:font-normal">Jenis Kelamin</span>
              <div className="flex items-center gap-2 sm:py-1 mb-4 sm:mb-0">
                <span className="text-slate-800 font-medium">
                  {user.gender !== null
                    ? user.gender === "male"
                      ? "Laki-laki"
                      : "Perempuan"
                    : "-"}
                </span>
                <button
                  onClick={() =>
                    openUpdateModal(
                      "Ubah Jenis Kelamin",
                      "Jenis Kelamin",
                      "gender",
                      user.gender,
                    )
                  }
                  className="text-primary text-xs font-medium hover:underline ml-2 transition-all"
                >
                  {user.gender ? "Ubah" : "Tambah Jenis Kelamin"}
                </button>
              </div>
            </div>
          </section>

          {/* Section: Kontak */}
          <section className="space-y-4 sm:space-y-6">
            <h3 className="font-semibold text-slate-800">Ubah Kontak</h3>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-y-6 text-sm">
              <span className="text-slate-500 sm:py-1 text-xs sm:text-sm uppercase sm:normal-case tracking-wider sm:tracking-normal font-semibold sm:font-normal">Email</span>
              <div className="flex items-center gap-2 sm:py-1 mb-4 sm:mb-0">
                <span className="text-slate-800 font-medium">
                  {user.email || "-"}
                </span>
                <button
                  onClick={() =>
                    openUpdateModal(
                      "Ubah Email",
                      "Alamat Email",
                      "email",
                      user.email,
                    )
                  }
                  className="text-primary text-xs font-medium hover:underline ml-2 transition-all"
                >
                  {user.email ? "Ubah" : "Tambah Email"}
                </button>
              </div>

              <span className="text-slate-500 sm:py-1 text-xs sm:text-sm uppercase sm:normal-case tracking-wider sm:tracking-normal font-semibold sm:font-normal">Nomor HP</span>
              <div className="flex flex-wrap items-center gap-3 sm:py-1 mb-4 sm:mb-0">
                <span className="text-slate-800 font-semibold tracking-wide">
                  {user.phone || "-"}
                </span>
                <button
                  onClick={() =>
                    openUpdateModal(
                      "Ubah Nomor HP",
                      "Nomor Telepon",
                      "phone",
                      user.phone,
                    )
                  }
                  className="text-primary text-xs font-medium hover:underline ml-1 transition-all"
                >
                  {user.phone ? "Ubah" : "Tambah Nomor HP"}
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
      <ModalUpdateData
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalConfig.title}
        formTitle={modalConfig.formTitle}
        field={modalConfig.field}
        initialValue={modalConfig.value}
        onSuccess={refreshUser}
      />
    </div>
  );
}
