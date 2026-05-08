"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { api } from "@/lib/api-client";
import { useRouter } from "next/navigation";

interface AccountContextType {
  user: any;
  loading: boolean;
  refreshUser: () => Promise<void>;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchUser = async () => {
    try {
      const response = await api.get<any>("/user");
      if (response.status === "success") {
        setUser(response.data);
      }
    } catch (error) {
      console.error("Error fetching user:", error);
      // Only redirect if it's an auth error
      localStorage.removeItem("access_token");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event("storage"));
      router.push("/");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      fetchUser();
    } else {
      router.push("/");
      setLoading(false);
    }
  }, [router]);

  return (
    <AccountContext.Provider value={{ user, loading, refreshUser: fetchUser }}>
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  const context = useContext(AccountContext);
  if (context === undefined) {
    throw new Error("useAccount must be used within an AccountProvider");
  }
  return context;
}
