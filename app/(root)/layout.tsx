import Footer from "@/components/footer";
import Header from "@/components/header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="min-h-screen w-full max-w-6xl px-4 py-6 mx-auto">
        {children}
      </main>
      <Footer />
    </>
  );
}
