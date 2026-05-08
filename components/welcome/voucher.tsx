import Image from "next/image";
import { api } from "@/lib/api-client";
import { ApiResponse, Voucher as VoucherType } from "@/types/api";
import VoucherList from "./voucher-list";

export default async function Voucher() {
  let vouchers: VoucherType[] = [];

  try {
    const response = await api.get<ApiResponse<VoucherType[]>>("/list-voucher");
    vouchers = response.data;
  } catch (error) {
    console.error("Failed to fetch vouchers:", error);
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col px-1 sm:px-0">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 sm:w-14 sm:h-14 shrink-0">
            <Image
              src="/icons/voucher.svg"
              alt="Voucher"
              width={48}
              height={48}
            />
          </div>
          <h1 className="font-bold text-xl sm:text-2xl">
            Buruan ambil vouchernya
          </h1>
        </div>
        <p className="text-sm sm:text-base text-gray-500">
          Dapatkan voucher khusus untuk kamu gunakan saat bermain di Petualoka
        </p>
      </div>
      
      <VoucherList vouchers={vouchers} />
    </div>
  );
}
