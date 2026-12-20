"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "واش نقدر نفتح الطلبية قبل الدفع؟",
    answer:
      "نعم، عندك الحق تقلبي الطلبية ديالك وتتأكدي من الثوب واللون والمقاس قبل الدفع.",
  },
  {
    question: "واش غايوصّلني نفس اللون اللي فالصورة؟",
    answer: "نعم، جميع الصور حقيقية واللون مطابق للصورة.",
  },
  {
    question: "واش كاين استبدال إلى ما جانيش القياس؟",
    answer: "نعم، إمكانية الاستبدال خلال 48 ساعة من الاستلام.",
  },
  {
    question: "شحال دالوقت كايوصل التوصيل؟",
    answer: "يوم إلى يومين للمدن الكبيرة، ويومين إلى 3 أيام للنواحي.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white border border-[#E8DFD3] rounded-2xl p-5 sm:p-6 shadow-xs">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#E8DFD3] text-[#B08968] flex items-center justify-center shrink-0">
          <HelpCircle className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
            الأسئلة الشائعة
          </h2>
          <p className="text-xs text-[#111111]/60">
            كل ما تحتاجين معرفته قبل تأكيد طلبك
          </p>
        </div>
      </div>

      <div className="divide-y divide-[#E8DFD3]">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className="py-3 first:pt-1 last:pb-1">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-3 text-right py-1.5 font-bold text-sm sm:text-base text-[#111111] hover:text-[#B08968] transition-colors cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#B08968] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <p className="pt-2 pb-1 text-sm text-[#111111]/75 leading-relaxed">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
