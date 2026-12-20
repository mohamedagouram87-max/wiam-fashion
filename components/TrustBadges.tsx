import { Banknote, Truck, ShieldCheck, RefreshCw } from "lucide-react";

interface TrustBadgesProps {
  compact?: boolean;
}

const BADGES = [
  {
    icon: Banknote,
    title: "الدفع عند الاستلام",
    compactTitle: "الدفع عند الاستلام",
    desc: "خلّصي حتى توصلك الطلبية وتقلبيها",
  },
  {
    icon: Truck,
    title: "توصيل حتى لباب الدار",
    compactTitle: "توصيل لباب الدار",
    desc: "توصيل سريع لجميع مدن ونواحي المغرب",
  },
  {
    icon: ShieldCheck,
    title: "أفضل جودة",
    compactTitle: "جودة مضمونة",
    desc: "أثواب فاخرة وخياطة متقونة 100%",
  },
  {
    icon: RefreshCw,
    title: "استبدال خلال 48 ساعة",
    compactTitle: "استبدال خلال 48 ساعة",
    desc: "إمكانية تغيير المقاس بكل سهولة",
  },
];

export default function TrustBadges({ compact = false }: TrustBadgesProps) {
  if (compact) {
    return (
      <div className="grid grid-cols-2 gap-2.5">
        {BADGES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.compactTitle}
              className="flex items-center gap-2.5 bg-[#FAF8F5] border border-[#E8DFD3] rounded-xl px-3 py-2.5"
            >
              <div className="w-8 h-8 rounded-full bg-[#B08968]/15 text-[#B08968] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-[#111111] leading-snug">
                {item.compactTitle}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {BADGES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white border border-[#E8DFD3] rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center gap-2.5 shadow-xs"
            >
              <div className="w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#E8DFD3] text-[#B08968] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#111111]">
                {item.title}
              </h3>
              <p className="text-xs text-[#111111]/65 leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
