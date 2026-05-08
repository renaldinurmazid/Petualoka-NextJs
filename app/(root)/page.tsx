import WelcomeBanner from "@/components/welcome/banner";
import Blog from "@/components/welcome/blog";
import Product from "@/components/welcome/product";
import Voucher from "@/components/welcome/voucher";
import Image from "next/image";

export default function Home() {
  return (
    <section className="min-h-screen w-full flex flex-col space-y-6 sm:space-y-14">
      <WelcomeBanner />
      <Voucher/>
      <Product/>
      <Blog/>
    </section>
  );
}
