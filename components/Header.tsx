import Link from "next/link";
import { SITE_CONFIG, WHATSAPP_BASE_URL } from "@/lib/config";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white">
      {/* Top Announcement Bar */}
      <div className="bg-[#B08968] text-white text-center px-3 py-2 text-xs sm:text-sm font-medium tracking-wide">
        {SITE_CONFIG.announcement}
      </div>

      {/* Minimal Centered Header */}
      <div className="border-b border-[#E8DFD3] bg-white/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-col items-center gap-2.5">
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <img
              src="/images/logo.jpg"
              alt={SITE_CONFIG.brandAr}
              className="w-10 h-10 rounded-full object-cover border border-[#E8DFD3] shadow-xs"
            />
            <div className="text-center">
              <span className="block text-xl sm:text-2xl font-bold tracking-tight text-[#111111] leading-tight">
                {SITE_CONFIG.brandAr}
              </span>
              <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#B08968] uppercase">
                {SITE_CONFIG.brandEn}
              </span>
            </div>
          </Link>

          <nav
            aria-label="التنقل الرئيسي"
            className="flex items-center justify-center gap-6 sm:gap-8 text-sm font-semibold text-[#111111]/80"
          >
            <Link
              href="/"
              className="hover:text-[#B08968] transition-colors py-0.5"
            >
              الرئيسية
            </Link>
            <Link
              href="/#products"
              className="hover:text-[#B08968] transition-colors py-0.5"
            >
              المنتجات
            </Link>
            <a
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                "السلام عليكم، بغيت نستفسر على منتجات وئام فاشن"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B08968] transition-colors py-0.5"
            >
              تواصل معنا
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
