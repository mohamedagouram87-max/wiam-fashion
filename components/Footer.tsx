import { MessageCircle } from "lucide-react";
import {
  SITE_CONFIG,
  WHATSAPP_BASE_URL,
  WHATSAPP_DISPLAY,
} from "@/lib/config";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E8DFD3] mt-14">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col items-center text-center gap-5">
        <div className="flex flex-col items-center gap-2">
          <img
            src="/images/logo.jpg"
            alt={SITE_CONFIG.brandAr}
            className="w-12 h-12 rounded-full object-cover border border-[#E8DFD3]"
          />
          <h2 className="text-xl font-bold text-[#111111]">
            {SITE_CONFIG.brandAr}
          </h2>
          <p className="text-[11px] font-semibold tracking-[0.25em] text-[#B08968] uppercase">
            {SITE_CONFIG.brandEn}
          </p>
          <p className="text-sm text-[#111111]/70 max-w-md">
            سحر الاحتشام مع ضمان الجودة — تشكيلة شتوية مختارة بعناية مع التوصيل
            السريع لجميع مدن المغرب والدفع عند الاستلام.
          </p>
        </div>

        <a
          href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
            "السلام عليكم وئام فاشن، عندي استفسار بخصوص الطلب"
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1FB858] text-white font-bold px-6 py-3 rounded-full shadow-sm transition-colors text-sm sm:text-base"
        >
          <MessageCircle className="w-5 h-5" />
          <span>تواصلي معنا عبر واتساب — </span>
          <span dir="ltr">{WHATSAPP_DISPLAY}</span>
        </a>

        <div className="w-full border-t border-[#E8DFD3] pt-5 text-xs text-[#111111]/55">
          © {new Date().getFullYear()} {SITE_CONFIG.brandAr} ({SITE_CONFIG.domain}) — جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
