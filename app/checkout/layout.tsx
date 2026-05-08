import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 py-4 sticky top-0 z-50 w-full">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-80 transition-all"
          >
            <Image
              src="/app-logo.svg"
              alt="Logo"
              width={32}
              height={32}
              className="shrink-0"
            />
            <span className="font-bold text-primary text-xl tracking-tight">
              Petualoka
            </span>
          </Link>
        </div>
      </header>

      <main className="min-h-screen w-full max-w-6xl px-4 py-6 mx-auto">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] sm:text-xs text-slate-400 text-center">
            © 2026 Petualoka Adventure. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 grayscale opacity-50">
              <Image src="/app-logo.svg" alt="Payment" width={16} height={16} />
              <span className="text-[10px] text-slate-400 font-medium">
                SSL Secured
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
