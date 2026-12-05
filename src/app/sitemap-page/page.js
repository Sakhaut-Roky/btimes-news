import Link from "next/link";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { BRAND, SITE_URL } from "@/lib/brand";
import { getNewsDataset } from "@/lib/news";
import { buildMenuRows } from "@/lib/sections";

export const metadata = {
  title: "সাইট ম্যাপ",
  description: `${BRAND.banglaName}-এর বিনোদন বিভাগ, ভিডিও থিয়েটার, ফটো লুকবুক ও নীতিমালার সম্পূর্ণ তালিকা।`,
  alternates: { canonical: `${SITE_URL}/sitemap-page` },
};

export default async function HtmlSitemapPage() {
  const { categories } = await getNewsDataset();
  const { all } = buildMenuRows(categories);

  return (
    <>
      <Header />
      <main className="flex-1 site-container py-8 max-w-5xl space-y-8">
        <div className="border-t-4 border-t-[#0A4DA2] border-b border-b-[#e6e1d8] dark:border-b-[#1f2640] pt-3 pb-4">
          <h1 className="font-display-bn text-3xl font-black text-[#0d0d12] dark:text-white">
            সাইট ম্যাপ
          </h1>
          <p className="mt-1 text-sm text-[#4b5563] dark:text-slate-400">
            {BRAND.banglaName}-এর বিনোদন বিভাগ, ভিডিও থিয়েটার, ফটো লুকবুক ও নীতিমালার সম্পূর্ণ তালিকা।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="rounded-xl border border-[#e6e1d8] dark:border-[#1f2640] bg-white dark:bg-[#101424] p-5">
            <h2 className="font-display-bn text-lg font-extrabold text-[#0A4DA2] dark:text-[#F5B731] mb-3">
              বিনোদন বিভাগ ও মাল্টিমিডিয়া
            </h2>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {all.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    className="font-semibold hover:text-[#0A4DA2] dark:hover:text-[#F5B731] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-[#e6e1d8] dark:border-[#1f2640] bg-white dark:bg-[#101424] p-5">
            <h2 className="font-display-bn text-lg font-extrabold text-[#0A4DA2] dark:text-[#F5B731] mb-3">
              নীতিমালা ও তথ্য
            </h2>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {[
                ["আমাদের পরিচয় (About)", "/about"],
                ["যোগাযোগ (Contact)", "/contact"],
                ["বিজ্ঞাপন (Advertisement)", "/advertise"],
                ["গোপনীয়তা নীতিমালা (Privacy)", "/privacy"],
                ["কুকি নীতিমালা (Cookies)", "/cookies"],
                ["ব্যবহারের শর্তাবলি (Terms)", "/terms"],
                ["ডিএমসিএ (DMCA)", "/dmca"],
                ["কোড অব এথিক্স", "/ethics"],
                ["আর্কাইভ ক্যালেন্ডার", "/archive-calendar"],
                ["প্রিন্ট সংস্করণ", "/print"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-semibold hover:text-[#0A4DA2] dark:hover:text-[#F5B731] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
