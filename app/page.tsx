import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import TrustBadges from "@/components/TrustBadges";

export default function HomePage() {
  return (
    <div className="bg-[#FAF8F5]">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-white border-b border-[#E8DFD3]">
        <div className="max-w-6xl mx-auto px-4 py-10 sm:py-16">
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-4 sm:gap-5">
            <span className="inline-flex items-center gap-1.5 bg-[#FAF8F5] border border-[#E8DFD3] text-[#B08968] text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>تشكيلة شتاء 2026</span>
            </span>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] leading-snug tracking-tight">
              تشكيلة شتاء 2026 —{" "}
              <span className="text-[#B08968]">أناقة محتشمة بجودة عالية</span>
            </h1>

            <p className="text-sm sm:text-base text-[#111111]/70 leading-relaxed max-w-xl">
              اختاري إطلالتك الشتوية الراقية من أثواب فاخرة وقصّات محتشمة تناسب
              كل الأذواق. توصيل سريع لجميع مدن المغرب مع إمكانية فتح الطلبية قبل
              الدفع عند الاستلام.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#B08968] text-white font-bold px-7 py-3.5 rounded-xl text-sm sm:text-base transition-colors shadow-sm"
              >
                <span>تصفحي التشكيلة الآن</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section id="products" className="max-w-6xl mx-auto px-4 pt-10 sm:pt-14 pb-4">
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-xs font-bold tracking-widest text-[#B08968] uppercase">
            WINTER COLLECTION 2026
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mt-1">
            منتجاتنا المختارة
          </h2>
          <p className="text-sm text-[#111111]/65 mt-2">
            اضغطي على أي موديل لاختيار اللون والمقاس والطلب مباشرة
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PRODUCTS.map((product) => {
            const discount = Math.round(
              ((product.oldPrice - product.price) / product.oldPrice) * 100
            );

            return (
              <article
                key={product.id}
                className="group bg-white border border-[#E8DFD3] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Cover Image */}
                <Link
                  href={`/product/${product.id}`}
                  className="relative block aspect-[4/5] bg-[#FAF8F5] overflow-hidden"
                >
                  <img
                    src={product.coverImage}
                    alt={product.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />

                  {/* New Badge */}
                  <span className="absolute top-3 right-3 bg-[#111111] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                    جديد
                  </span>

                  {/* Discount Pill */}
                  <span className="absolute top-3 left-3 bg-[#B08968] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                    -{discount}%
                  </span>
                </Link>

                {/* Card Body */}
                <div className="p-4 flex flex-col flex-1 gap-3">
                  <div>
                    <Link
                      href={`/product/${product.id}`}
                      className="block hover:text-[#B08968] transition-colors"
                    >
                      <h3 className="text-base sm:text-lg font-extrabold text-[#111111] leading-snug">
                        {product.name}{" "}
                        <span className="text-xs font-semibold text-[#B08968]">
                          ({product.subtitle})
                        </span>
                      </h3>
                    </Link>

                    <p className="text-xs text-[#111111]/65 mt-1 line-clamp-1">
                      {product.fabric}
                    </p>
                  </div>

                  {/* Price Row */}
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xl font-extrabold text-[#111111]">
                      {product.price}{" "}
                      <span className="text-sm font-bold">د.م</span>
                    </span>
                    <span className="text-sm text-[#111111]/40 line-through font-medium">
                      {product.oldPrice} د.م
                    </span>
                  </div>

                  {/* Circular Color Preview Dots */}
                  <div className="flex items-center gap-1.5 pt-0.5">
                    {product.colors.map((color) => (
                      <span
                        key={color.name}
                        title={color.name}
                        aria-label={color.name}
                        className="w-5 h-5 rounded-full border border-[#E8DFD3] shadow-2xs shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                    <span className="text-[11px] text-[#111111]/55 mr-1">
                      {product.colors.length} ألوان
                    </span>
                  </div>

                  {/* Direct CTA Button */}
                  <div className="mt-auto pt-2">
                    <Link
                      href={`/product/${product.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#B08968] text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors"
                    >
                      <span>اطلبي الآن</span>
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4 Trust Badges */}
      <TrustBadges />
    </div>
  );
}
