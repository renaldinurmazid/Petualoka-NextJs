"use client";

import { useRouter } from "next/navigation";
import { api } from "@/lib/api-client";
import { Loader2 } from "lucide-react";
import { AccountProvider, useAccount } from "./AccountContext";

function AccountSidebar() {
  const { user, loading } = useAccount();
  const router = useRouter();

  if (loading) return null;
  if (!user) return null;

  return (
    <div className="w-full lg:w-[240px] border lg:sticky lg:top-24 border-slate-200 rounded-lg overflow-hidden shrink-0 bg-white shadow-sm sm:shadow-none">
      <div className="flex items-center gap-3 justify-start border-b border-slate-200 p-3 sm:p-4">
        <img
          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=f5f5f5`}
          alt={user.name}
          className="w-10 h-10 rounded-full"
        />
        <div className="-space-y-0.5">
          <h6 className="font-semibold text-sm text-slate-800">
            {user.name}
          </h6>
          <p className="text-[11px] sm:text-xs text-slate-600">
            Saldo: <span className="font-bold text-primary">
              {user.wallet?.balance_formatted || "Rp0"}
            </span>
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-1 divide-x lg:divide-x-0 lg:divide-y divide-slate-100">
        <div className="p-3 sm:p-4 space-y-2">
          <h6 className="text-slate-400 font-semibold text-[10px] uppercase tracking-wider">Profil</h6>
          <div className="flex flex-col gap-1">
            <button
              onClick={() => router.push("/account/settings")}
              className="text-xs font-medium hover:bg-gray-50 py-1.5 px-2 w-full text-start rounded-md text-primary bg-primary/5"
            >
              Biodata Diri
            </button>
          </div>
        </div>
        
        <div className="p-3 sm:p-4 space-y-2">
          <h6 className="text-slate-400 font-semibold text-[10px] uppercase tracking-wider">Transaksi</h6>
          <div className="flex flex-col gap-1">
            <button
              onClick={() => router.push("/account/payment-list")}
              className="text-xs font-medium hover:bg-gray-50 py-1.5 px-2 w-full text-start rounded-md text-slate-700"
            >
              Menunggu Bayar
            </button>
            <button
              onClick={() => router.push("/account/order-list")}
              className="text-xs font-medium hover:bg-gray-50 py-1.5 px-2 w-full text-start rounded-md text-slate-700"
            >
              Daftar Pesanan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AccountContent({ children }: { children: React.ReactNode }) {
  const { loading } = useAccount();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px] w-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return <div className="flex-1 w-full">{children}</div>;
}

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AccountProvider>
      <div className="flex flex-col lg:flex-row gap-6 justify-start items-start p-4 lg:p-0">
        <AccountSidebar />
        <AccountContent>{children}</AccountContent>
      </div>
    </AccountProvider>
  );
}
